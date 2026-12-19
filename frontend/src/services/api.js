import {
  SPANISH_A1_COURSE,
  SPANISH_A1_LESSONS,
} from "../data/spanishA1.js";
const USERS_KEY = "langolearning_users";
const CURRENT_USER_KEY = "langolearning_current_user";
const COURSES_KEY = "langolearning_courses";
const QUIZZES_KEY = "langolearning_quizzes";
const LEARNING_RECORDS_KEY = "langolearning_learning_records_v1";
const LEGACY_PROGRESS_KEY = "langolearning_progress";
const ENROLLMENTS_KEY = "langolearning_enrollments_v1";
const CERTIFICATES_KEY = "langolearning_certificates_v1";

function readData(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getLearningRecords() {
  const currentRecords = readData(LEARNING_RECORDS_KEY, null);
  if (Array.isArray(currentRecords)) return currentRecords;

  // Migrate older API records only when they are an array. The old tracker
  // sometimes stored a summary object under this key, so leave that untouched.
  const legacyRecords = readData(LEGACY_PROGRESS_KEY, []);
  if (Array.isArray(legacyRecords) && legacyRecords.length > 0) {
    saveData(LEARNING_RECORDS_KEY, legacyRecords);
    return legacyRecords;
  }

  return [];
}

function getUsers() {
  return readData(USERS_KEY);
}

function getCurrentUser() {
  return readData(CURRENT_USER_KEY, null);
}

function requireRole(...roles) {
  const user = getCurrentUser();

  if (!user || !roles.includes(user.role?.toLowerCase())) {
    throw new Error("You do not have permission to perform this action.");
  }

  return user;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const api = {
  // AUTHENTICATION

  register(userData) {
    const users = getUsers();
    const email = userData.email.trim().toLowerCase();

    if (users.some((user) => user.email.toLowerCase() === email)) {
      throw new Error("An account with this email already exists.");
    }

    const newUser = {
      id: createId(),
      ...userData,
      email,
      role: (userData.role || "student").toLowerCase(),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveData(USERS_KEY, users);

    return newUser;
  },

  login(email, password) {
    const users = getUsers();

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      throw new Error("Incorrect email or password.");
    }

    return user;
  },

  // USER MANAGEMENT

  getUsers() {
    requireRole("admin");
    return getUsers().map(({ password, ...user }) => user);
  },

  getUserById(userId) {
    const currentUser = getCurrentUser();

    if (currentUser?.role !== "admin" && currentUser?.id !== userId) {
      throw new Error("You cannot view this account.");
    }

    const user = getUsers().find((item) => item.id === userId);

    if (!user) throw new Error("User not found.");

    const { password, ...safeUser } = user;
    return safeUser;
  },

  updateUser(userId, updates) {
    const currentUser = getCurrentUser();

    if (currentUser?.role !== "admin" && currentUser?.id !== userId) {
      throw new Error("You cannot edit this account.");
    }

    const users = getUsers();
    const index = users.findIndex((user) => user.id === userId);

    if (index === -1) throw new Error("User not found.");

    const safeUpdates = { ...updates };
    delete safeUpdates.id;
    delete safeUpdates.password;

    if (currentUser?.role !== "admin") {
      delete safeUpdates.role;
    }

    users[index] = { ...users[index], ...safeUpdates };
    saveData(USERS_KEY, users);

    return this.getUserById(userId);
  },

  deleteUser(userId) {
    requireRole("admin");

    const users = getUsers();
    const updatedUsers = users.filter((user) => user.id !== userId);

    if (updatedUsers.length === users.length) {
      throw new Error("User not found.");
    }

    saveData(USERS_KEY, updatedUsers);
    return true;
  },

  // COURSE MANAGEMENT

  getCourses() {
    return readData(COURSES_KEY);
  },

  // STUDENT COURSE ENROLLMENT

  getAvailableCourses() {
  const builtInCourse = {
    ...SPANISH_A1_COURSE,
    status: "published",
    source: "builtin",
    lessonCount: SPANISH_A1_LESSONS.length,
  };

  const teacherCourses = this.getCourses().filter(
    (course) => String(course.status || "").toLowerCase() === "published"
  );

  return [
    builtInCourse,
    ...teacherCourses.filter(
      (course) => String(course.id) !== String(builtInCourse.id)
    ),
  ];
},

  getStudentEnrollments() {
    const student = requireRole("student");
    return readData(ENROLLMENTS_KEY).filter(
      (enrollment) => enrollment.studentId === student.id
    );
  },

  enrollInCourse(courseId) {
    const student = requireRole("student");
    const course = this.getAvailableCourses().find(
      (item) => String(item.id) === String(courseId)
    );

    if (!course) {
      throw new Error("This course is not available for enrollment.");
    }

    const enrollments = readData(ENROLLMENTS_KEY);
    const existingEnrollment = enrollments.find(
      (item) => item.studentId === student.id && String(item.courseId) === String(courseId)
    );

    if (existingEnrollment) return existingEnrollment;

    const enrollment = {
      id: createId(),
      studentId: student.id,
      courseId: course.id,
      enrolledAt: new Date().toISOString(),
      status: "active",
    };

    enrollments.push(enrollment);
    saveData(ENROLLMENTS_KEY, enrollments);
    return enrollment;
  },

  getStudentCourses() {
    const student = requireRole("student");
    const coursesById = new Map(
      this.getAvailableCourses().map((course) => [String(course.id), course])
    );
    const records = this.getProgress(student.id);

    return this.getStudentEnrollments()
      .map((enrollment) => {
        const course = coursesById.get(String(enrollment.courseId));
        if (!course) return null;

        const courseLessons = Array.isArray(course.lessons) ? course.lessons : [];
        const declaredLessonIds = Array.isArray(course.lessonIds)
          ? course.lessonIds.map(String)
          : courseLessons
              .map((lesson) => lesson && typeof lesson === "object" ? lesson.id : lesson)
              .filter((id) => id !== undefined && id !== null)
              .map(String);
        const totalLessons = declaredLessonIds.length ||
          (Number.isFinite(Number(course.lessonCount)) ? Number(course.lessonCount) : 0);

        const matchingCompletions = records.filter((record) => {
          if (record.type !== "lesson_completed") return false;
          if (String(record.courseId) === String(course.id)) return true;
          const lessonReference = record.lessonId ?? record.referenceId;
          return declaredLessonIds.length > 0 && declaredLessonIds.includes(String(lessonReference));
        });
        const completedLessonIds = new Set(
          matchingCompletions.map((record) => String(record.lessonId ?? record.referenceId ?? record.id))
        );
        const completedLessons = Math.min(completedLessonIds.size, totalLessons || completedLessonIds.size);
        const progressPercent = totalLessons > 0
          ? Math.min(100, Math.round((completedLessons / totalLessons) * 100))
          : null;

        return {
          ...course,
          enrollment,
          progress: {
            completedLessons,
            totalLessons,
            percent: progressPercent,
            available: totalLessons > 0,
          },
        };
      })
      .filter(Boolean)
      .sort((a, b) => new Date(b.enrollment.enrolledAt) - new Date(a.enrollment.enrolledAt));
  },

  createCourse(courseData) {
    const user = requireRole("teacher", "admin");

    const course = {
      id: createId(),
      ...courseData,
      teacherId: user.id,
      status: user.role === "admin" ? "published" : "pending",
      createdAt: new Date().toISOString(),
    };

    const courses = this.getCourses();
    courses.push(course);
    saveData(COURSES_KEY, courses);

    return course;
  },

  updateCourse(courseId, updates) {
    const user = requireRole("teacher", "admin");
    const courses = this.getCourses();
    const index = courses.findIndex((course) => course.id === courseId);

    if (index === -1) throw new Error("Course not found.");

    const course = courses[index];

    if (user.role !== "admin" && course.teacherId !== user.id) {
      throw new Error("You cannot edit this course.");
    }

    const safeUpdates = { ...updates };
    delete safeUpdates.id;
    delete safeUpdates.status;
    delete safeUpdates.teacherId;

    courses[index] = { ...course, ...safeUpdates };
    saveData(COURSES_KEY, courses);

    return courses[index];
  },

  submitCourse(courseId) {
    const user = requireRole("teacher");
    const courses = this.getCourses();
    const index = courses.findIndex((course) => course.id === courseId);

    if (index === -1) throw new Error("Course not found.");

    if (courses[index].teacherId !== user.id) {
      throw new Error("You cannot submit another teacher's course.");
    }

    courses[index].status = "pending";
    saveData(COURSES_KEY, courses);

    return courses[index];
  },

  approveCourse(courseId) {
    requireRole("admin");

    const courses = this.getCourses();
    const index = courses.findIndex((course) => course.id === courseId);

    if (index === -1) throw new Error("Course not found.");

    courses[index].status = "published";
    courses[index].reviewedAt = new Date().toISOString();

    saveData(COURSES_KEY, courses);
    return courses[index];
  },

  rejectCourse(courseId, reason = "") {
    requireRole("admin");

    const courses = this.getCourses();
    const index = courses.findIndex((course) => course.id === courseId);

    if (index === -1) throw new Error("Course not found.");

    courses[index].status = "rejected";
    courses[index].rejectionReason = reason;
    courses[index].reviewedAt = new Date().toISOString();

    saveData(COURSES_KEY, courses);
    return courses[index];
  },

  deleteCourse(courseId) {
    const user = requireRole("teacher", "admin");
    const courses = this.getCourses();
    const course = courses.find((item) => item.id === courseId);

    if (!course) throw new Error("Course not found.");

    if (user.role !== "admin" && course.teacherId !== user.id) {
      throw new Error("You cannot delete this course.");
    }

    saveData(
      COURSES_KEY,
      courses.filter((item) => item.id !== courseId)
    );

    return true;
  },

  // STUDENT QUIZ EXPERIENCE


  getAvailableQuizzes() {
    const student = requireRole("student");

    const enrolledCourseIds = new Set(
      this.getStudentEnrollments().map((item) => String(item.courseId))
    );

    const publishedCourses = new Map(
      this.getAvailableCourses().map((course) => [
        String(course.id),
        course,
      ])
    );

    // Built-in Spanish A1 quizzes
    const spanishQuizzes = SPANISH_A1_LESSONS.map((lesson) => ({
      id: `builtin-quiz-${lesson.id}`,
      courseId: SPANISH_A1_COURSE.id,
      courseTitle: SPANISH_A1_COURSE.title,
      title: `${lesson.title} Quiz`,
      description: `Test what you've learned in ${lesson.title}.`,
      difficulty: "A1 Beginner",
      status: "published",
      source: "builtin",
      lessonId: lesson.id,
      questions: lesson.quiz.map((question) => ({
        ...question,
        explanation: question.explanation || "",
      })),
    }));

    // Keep teacher-created quizzes
    const teacherQuizzes = readData(QUIZZES_KEY)
      .filter((quiz) => {
        const courseId = String(quiz.courseId ?? "");
        const status = String(quiz.status || "published").toLowerCase();

        return (
          courseId &&
          enrolledCourseIds.has(courseId) &&
          publishedCourses.has(courseId) &&
          !["draft", "pending", "unpublished", "rejected"].includes(status)
        );
      })
      .map((quiz) => ({
        ...quiz,
        courseTitle:
          publishedCourses.get(String(quiz.courseId))?.title ||
          publishedCourses.get(String(quiz.courseId))?.name ||
          "Your course",
      }));

    const availableSpanishQuizzes = enrolledCourseIds.has(
      String(SPANISH_A1_COURSE.id)
    )
      ? spanishQuizzes
      : [];

    return [...availableSpanishQuizzes, ...teacherQuizzes];
  },


  getStudentQuizAttempts() {
    const student = requireRole("student");
    return this.getProgress(student.id)
      .filter((record) => record.type === "quiz_completed")
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  },

  getQuizForStudent(quizId) {
    const quiz = this.getAvailableQuizzes().find(
      (item) => String(item.id) === String(quizId)
    );
    if (!quiz) throw new Error("This quiz is not available in your enrolled courses.");
    return quiz;
  },

  submitQuizAttempt(quizId, selectedAnswers) {
    requireRole("student");
    const quiz = this.getQuizForStudent(quizId);
    const questions = Array.isArray(quiz.questions) ? quiz.questions : [];

    if (questions.length === 0) {
      throw new Error("This quiz does not contain any questions yet.");
    }

    const responses = questions.map((question, index) => {
      const options = question.options || question.choices || question.answers || [];
      if (!Array.isArray(options) || options.length < 2) {
        throw new Error(`Question ${index + 1} needs at least two answer options.`);
      }

      const selectedIndex = Number(selectedAnswers?.[index]);
      if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= options.length) {
        throw new Error(`Please answer question ${index + 1} before submitting.`);
      }

      const optionText = (option) => {
        if (option && typeof option === "object") {
          return String(option.text ?? option.label ?? option.value ?? option.id ?? "");
        }
        return String(option);
      };
      const correctValue = question.correctAnswer ?? question.answer ??
        question.correctOption ?? question.correctIndex;

      if (correctValue === undefined || correctValue === null) {
        throw new Error(`Question ${index + 1} is missing its correct answer.`);
      }

      let correctIndex = -1;
      if (Number.isInteger(Number(correctValue)) && String(correctValue).trim() !== "" &&
          Number(correctValue) >= 0 && Number(correctValue) < options.length) {
        correctIndex = Number(correctValue);
      } else {
        correctIndex = options.findIndex(
          (option) => optionText(option).trim().toLowerCase() === String(correctValue).trim().toLowerCase()
        );
      }

      if (correctIndex < 0) {
        throw new Error(`Question ${index + 1} has an invalid correct answer.`);
      }

      const questionText = question.question ?? question.prompt ?? question.text ?? `Question ${index + 1}`;
      return {
        question: String(questionText),
        options: options.map(optionText),
        selectedIndex,
        selectedAnswer: optionText(options[selectedIndex]),
        correctIndex,
        correctAnswer: optionText(options[correctIndex]),
        isCorrect: selectedIndex === correctIndex,
        explanation: question.explanation || "",
      };
    });

    const score = responses.filter((response) => response.isCorrect).length;
    const maxScore = responses.length;
    const percentage = Math.round((score / maxScore) * 100);

    return this.updateProgress({
      type: "quiz_completed",
      quizId: quiz.id,
      courseId: quiz.courseId,
      title: quiz.title || quiz.name || "Quiz",
      score,
      maxScore,
      percentage,
      responses,
    });
  },

  // QUIZ MANAGEMENT

  getQuizzes(courseId = null) {
    const quizzes = readData(QUIZZES_KEY);

    return courseId
      ? quizzes.filter((quiz) => quiz.courseId === courseId)
      : quizzes;
  },

  createQuiz(quizData) {
    const user = requireRole("teacher", "admin");

    if (user.role === "teacher") {
      const course = this.getCourses().find(
        (item) => item.id === quizData.courseId
      );

      if (!course || course.teacherId !== user.id) {
        throw new Error("You can only create quizzes for your own courses.");
      }
    }

    const quiz = {
      id: createId(),
      ...quizData,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
    };

    const quizzes = readData(QUIZZES_KEY);
    quizzes.push(quiz);
    saveData(QUIZZES_KEY, quizzes);

    return quiz;
  },

  deleteQuiz(quizId) {
    const user = requireRole("teacher", "admin");
    const quizzes = readData(QUIZZES_KEY);
    const quiz = quizzes.find((item) => item.id === quizId);

    if (!quiz) throw new Error("Quiz not found.");

    if (user.role !== "admin" && quiz.createdBy !== user.id) {
      throw new Error("You cannot delete this quiz.");
    }

    saveData(
      QUIZZES_KEY,
      quizzes.filter((item) => item.id !== quizId)
    );

    return true;
  },

  // COURSE COMPLETION CERTIFICATES

  getCertificates() {
    const student = requireRole("student");
    return readData(CERTIFICATES_KEY, []).filter(
      (certificate) => certificate.studentId === student.id
    );
  },

  awardCertificate(course) {
    const student = requireRole("student");
    if (!course?.id || !course?.title) {
      throw new Error("A valid course is required to award a certificate.");
    }

    const records = this.getProgress(student.id);
    const courseLessons = course.id === SPANISH_A1_COURSE.id
      ? SPANISH_A1_LESSONS
      : (Array.isArray(course.lessons) ? course.lessons : []);
    const totalLessons = courseLessons.length || Number(course.lessonCount) || 0;
    if (!totalLessons) throw new Error("This course has no lesson information.");

    const completedIds = new Set(
      records
        .filter((record) =>
          record.type === "lesson_completed" &&
          String(record.courseId) === String(course.id)
        )
        .map((record) => String(record.lessonId ?? record.referenceId))
    );

    if (completedIds.size < totalLessons) {
      return { certificate: null, created: false };
    }

    const certificates = readData(CERTIFICATES_KEY, []);
    const existing = certificates.find(
      (item) => item.studentId === student.id && String(item.courseId) === String(course.id)
    );
    if (existing) return { certificate: existing, created: false };

    const certificate = {
      id: createId(),
      studentId: student.id,
      studentName: student.name || "LangoLearning Student",
      courseId: course.id,
      courseName: course.title || course.name || "Completed Course",
      language: course.language || "Language Learning",
      completionDate: new Date().toISOString(),
      issuedAt: new Date().toISOString(),
    };
    certificates.push(certificate);
    saveData(CERTIFICATES_KEY, certificates);
    return { certificate, created: true };
  },

  // LEARNING PROGRESS

  getProgress(studentId = null) {
    const user = getCurrentUser();

    if (!user) throw new Error("Please log in first.");

    if (user.role === "student") {
      if (studentId && studentId !== user.id) {
        throw new Error("You can only view your own progress.");
      }

      studentId = user.id;
    } else if (user.role === "parent") {
      throw new Error("Parent progress access requires linked-child accounts.");
    } else if (user.role === "teacher") {
      const courses = this.getCourses();
      const ownsCourse = courses.some(
        (course) => course.teacherId === user.id
      );

      if (!ownsCourse) {
        throw new Error("You do not have access to this progress data.");
      }
    } else if (user.role !== "admin") {
      throw new Error("You do not have permission to view progress.");
    }

    const progress = getLearningRecords();

    return studentId
      ? progress.filter((item) => item.studentId === studentId)
      : progress;
  },

  updateProgress(progressData) {
    const user = requireRole("student");

    const progress = getLearningRecords();

    const entry = {
      id: createId(),
      ...progressData,
      referenceId:
        progressData.referenceId ??
        progressData.lessonId ??
        progressData.quizId ??
        progressData.word ??
        null,
      studentId: user.id,
      createdAt: new Date().toISOString(),
    };

    progress.push(entry);
    saveData(LEARNING_RECORDS_KEY, progress);

    return entry;
  },

  // STUDENT DASHBOARD SUMMARY

  getStudentLearningSummary() {
    const user = requireRole("student");
    const records = getLearningRecords().filter(
      (item) => item.studentId === user.id
    );
    const enrollments = this.getStudentEnrollments();

    const completedLessons = records.filter(
      (item) => item.type === "lesson_completed"
    );
    const quizAttempts = records.filter(
      (item) => item.type === "quiz_completed"
    );
    const scoredQuizzes = quizAttempts.filter(
      (item) => Number.isFinite(Number(item.score)) &&
        Number.isFinite(Number(item.maxScore)) && Number(item.maxScore) > 0
    );
    const averageQuizScore = scoredQuizzes.length
      ? Math.round(
          scoredQuizzes.reduce(
            (total, item) => total + (Number(item.score) / Number(item.maxScore)) * 100,
            0
          ) / scoredQuizzes.length
        )
      : null;

    const uniqueLessons = new Set(
      completedLessons.map((item) => item.referenceId ?? item.lessonId ?? item.id)
    );
    const lastLessonRecord = [...records]
      .filter((item) => item.type === "lesson_accessed")
      .sort(
        (a, b) =>
          new Date(b.createdAt || b.updatedAt || 0) -
          new Date(a.createdAt || a.updatedAt || 0)
      )[0];

    return {
      enrolledCourses: enrollments.length,
      lessonsCompleted: uniqueLessons.size,
      quizzesCompleted: quizAttempts.length,
      averageQuizScore,
      lastAccessedLesson: lastLessonRecord
        ? {
            lessonId: lastLessonRecord.lessonId,
            lessonTitle: lastLessonRecord.lessonTitle || "Your lesson",
            language: lastLessonRecord.language || "Language lesson",
            description: lastLessonRecord.description || "Continue your learning journey.",
            createdAt: lastLessonRecord.createdAt || lastLessonRecord.updatedAt,
          }
        : null,
      recentActivity: [...records]
        .sort(
          (a, b) =>
            new Date(b.createdAt || b.updatedAt || 0) -
            new Date(a.createdAt || a.updatedAt || 0)
        )
        .slice(0, 5),
      totalLearningActivities: records.length,
    };
  },
};

export default api;
