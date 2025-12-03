const {
  GraphQLObjectType,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
  GraphQLSchema,
  GraphQLNonNull,
  GraphQLID,
  GraphQLBoolean
} = require('graphql');
const axios = require('axios');

// Service URLs from environment
const STUDENT_SERVICE_URL = process.env.STUDENT_SERVICE_URL || 'http://localhost:9000';
const COURSE_SERVICE_URL = process.env.COURSE_SERVICE_URL || 'http://localhost:8000';

// University Type
const UniversityType = new GraphQLObjectType({
  name: 'University',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    location: { type: GraphQLString }
  })
});

// Student Type
const StudentType = new GraphQLObjectType({
  name: 'Student',
  fields: () => ({
    id: { type: GraphQLID },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    email: { type: GraphQLString },
    universityId: { type: GraphQLID },
    university: {
      type: UniversityType,
      async resolve(parent, args) {
        if (parent.universityId) {
          try {
            const response = await axios.get(
              `${STUDENT_SERVICE_URL}/universities/${parent.universityId}`
            );
            return response.data;
          } catch (error) {
            console.error('Error fetching university:', error.message);
            return null;
          }
        }
        return null;
      }
    }
  })
});

// Course Type
const CourseType = new GraphQLObjectType({
  name: 'Course',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    instructor: { type: GraphQLString },
    category: { type: GraphQLString },
    schedule: { type: GraphQLString }
  })
});

// Student with Courses Type
const StudentWithCoursesType = new GraphQLObjectType({
  name: 'StudentWithCourses',
  fields: () => ({
    id: { type: GraphQLID },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    email: { type: GraphQLString },
    university: {
      type: UniversityType,
      async resolve(parent, args) {
        if (parent.universityId) {
          try {
            const response = await axios.get(
              `${STUDENT_SERVICE_URL}/universities/${parent.universityId}`
            );
            return response.data;
          } catch (error) {
            console.error('Error fetching university:', error.message);
            return null;
          }
        }
        return null;
      }
    },
    courses: {
      type: new GraphQLList(CourseType),
      async resolve(parent, args) {
        try {
          const response = await axios.get(
            `${COURSE_SERVICE_URL}/api/courses/student/${parent.id}/`
          );
          return response.data;
        } catch (error) {
          console.error('Error fetching courses:', error.message);
          return [];
        }
      }
    }
  })
});

// Root Query
const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    // Get all students
    students: {
      type: new GraphQLList(StudentType),
      async resolve(parent, args) {
        try {
          const response = await axios.get(`${STUDENT_SERVICE_URL}/students`);
          return response.data;
        } catch (error) {
          console.error('Error fetching students:', error.message);
          throw new Error('Failed to fetch students');
        }
      }
    },

    // Get student by ID
    student: {
      type: StudentType,
      args: { id: { type: GraphQLID } },
      async resolve(parent, args) {
        try {
          const response = await axios.get(
            `${STUDENT_SERVICE_URL}/students/${args.id}`
          );
          return response.data;
        } catch (error) {
          console.error('Error fetching student:', error.message);
          throw new Error('Failed to fetch student');
        }
      }
    },

    // Get all courses
    courses: {
      type: new GraphQLList(CourseType),
      async resolve(parent, args) {
        try {
          const response = await axios.get(`${COURSE_SERVICE_URL}/api/courses/`);
          return response.data;
        } catch (error) {
          console.error('Error fetching courses:', error.message);
          throw new Error('Failed to fetch courses');
        }
      }
    },

    // Get course by ID
    course: {
      type: CourseType,
      args: { id: { type: GraphQLID } },
      async resolve(parent, args) {
        try {
          const response = await axios.get(
            `${COURSE_SERVICE_URL}/api/courses/${args.id}/`
          );
          return response.data;
        } catch (error) {
          console.error('Error fetching course:', error.message);
          throw new Error('Failed to fetch course');
        }
      }
    },

    // Get student with courses
    studentWithCourses: {
      type: StudentWithCoursesType,
      args: { id: { type: GraphQLID } },
      async resolve(parent, args) {
        try {
          const response = await axios.get(
            `${STUDENT_SERVICE_URL}/students/${args.id}`
          );
          return response.data;
        } catch (error) {
          console.error('Error fetching student with courses:', error.message);
          throw new Error('Failed to fetch student with courses');
        }
      }
    },

    // Search students
    searchStudents: {
      type: new GraphQLList(StudentType),
      args: { 
        name: { type: GraphQLString },
        email: { type: GraphQLString }
      },
      async resolve(parent, args) {
        try {
          let url = `${STUDENT_SERVICE_URL}/students/search?`;
          if (args.name) url += `name=${args.name}`;
          if (args.email) url += `email=${args.email}`;
          
          const response = await axios.get(url);
          return response.data;
        } catch (error) {
          console.error('Error searching students:', error.message);
          return [];
        }
      }
    }
  }
});

// Mutations
const Mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    // Create student
    createStudent: {
      type: StudentType,
      args: {
        firstName: { type: new GraphQLNonNull(GraphQLString) },
        lastName: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        universityId: { type: GraphQLID }
      },
      async resolve(parent, args) {
        try {
          const response = await axios.post(
            `${STUDENT_SERVICE_URL}/students`,
            {
              firstName: args.firstName,
              lastName: args.lastName,
              email: args.email,
              universityId: args.universityId
            }
          );
          return response.data;
        } catch (error) {
          console.error('Error creating student:', error.message);
          throw new Error('Failed to create student');
        }
      }
    },

    // Update student
    updateStudent: {
      type: StudentType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        firstName: { type: GraphQLString },
        lastName: { type: GraphQLString },
        email: { type: GraphQLString },
        universityId: { type: GraphQLID }
      },
      async resolve(parent, args) {
        try {
          const response = await axios.put(
            `${STUDENT_SERVICE_URL}/students/${args.id}`,
            {
              firstName: args.firstName,
              lastName: args.lastName,
              email: args.email,
              universityId: args.universityId
            }
          );
          return response.data;
        } catch (error) {
          console.error('Error updating student:', error.message);
          throw new Error('Failed to update student');
        }
      }
    },

    // Delete student
    deleteStudent: {
      type: GraphQLBoolean,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) }
      },
      async resolve(parent, args) {
        try {
          await axios.delete(`${STUDENT_SERVICE_URL}/students/${args.id}`);
          return true;
        } catch (error) {
          console.error('Error deleting student:', error.message);
          return false;
        }
      }
    },

    // Create course
    createCourse: {
      type: CourseType,
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        instructor: { type: new GraphQLNonNull(GraphQLString) },
        category: { type: GraphQLString },
        schedule: { type: GraphQLString }
      },
      async resolve(parent, args) {
        try {
          const response = await axios.post(
            `${COURSE_SERVICE_URL}/api/courses/`,
            {
              name: args.name,
              instructor: args.instructor,
              category: args.category,
              schedule: args.schedule
            }
          );
          return response.data;
        } catch (error) {
          console.error('Error creating course:', error.message);
          throw new Error('Failed to create course');
        }
      }
    },

    // Enroll student in course
    enrollStudent: {
      type: GraphQLBoolean,
      args: {
        studentId: { type: new GraphQLNonNull(GraphQLID) },
        courseId: { type: new GraphQLNonNull(GraphQLID) }
      },
      async resolve(parent, args) {
        try {
          await axios.post(
            `${COURSE_SERVICE_URL}/api/courses/${args.courseId}/enroll/`,
            {
              student_id: args.studentId
            }
          );
          return true;
        } catch (error) {
          console.error('Error enrolling student:', error.message);
          return false;
        }
      }
    }
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
});