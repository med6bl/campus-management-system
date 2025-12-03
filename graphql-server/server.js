const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Service URLs
const STUDENT_SERVICE_URL = process.env.STUDENT_SERVICE_URL || 'http://localhost:8081';
const COURSE_SERVICE_URL = process.env.COURSE_SERVICE_URL || 'http://localhost:8000';

// GraphQL Type Definitions
const typeDefs = `
  type University {
    id: ID!
    name: String!
    location: String!
  }

  type Student {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    universityId: ID
    university: University
  }

  type Course {
    id: ID!
    name: String!
    instructor: String!
    category: String!
    schedule: String!
  }

  type StudentWithCourses {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    university: University
    courses: [Course]
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
    universities: [University]
    courses: [Course]
    course(id: ID!): Course
    studentWithCourses(id: ID!): StudentWithCourses
  }

  type Mutation {
    createStudent(firstName: String!, lastName: String!, email: String!, universityId: ID): Student
    updateStudent(id: ID!, firstName: String, lastName: String, email: String, universityId: ID): Student
    deleteStudent(id: ID!): Boolean
    createUniversity(name: String!, location: String!): University
    updateUniversity(id: ID!, name: String, location: String): University
    deleteUniversity(id: ID!): Boolean
    createCourse(name: String!, instructor: String!, category: String, schedule: String): Course
    updateCourse(id: ID!, name: String, instructor: String, category: String, schedule: String): Course
    deleteCourse(id: ID!): Boolean
    enrollStudent(studentId: ID!, courseId: ID!): Boolean
    translate(text: String!, target: String!): Translation
    summarize(text: String!): Summary
  }

  type Translation {
    translation: String
    error: String
  }

  type Summary {
    summary: String
    error: String
  }
`;

// GraphQL Resolvers
const resolvers = {
  Query: {
    students: async () => {
      try {
        const response = await axios.get(`${STUDENT_SERVICE_URL}/students`);
        return response.data;
      } catch (error) {
        console.error('Error fetching students:', error.message);
        throw new Error('Failed to fetch students');
      }
    },

    student: async (_, { id }) => {
      try {
        const response = await axios.get(`${STUDENT_SERVICE_URL}/students/${id}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch student');
      }
    },

    universities: async () => {
      try {
        const response = await axios.get(`${STUDENT_SERVICE_URL}/universities`);
        return response.data;
      } catch (error) {
        console.error('Error fetching universities:', error.message);
        throw new Error('Failed to fetch universities');
      }
    },

    courses: async () => {
      try {
        const response = await axios.get(`${COURSE_SERVICE_URL}/api/courses/`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch courses');
      }
    },

    course: async (_, { id }) => {
      try {
        const response = await axios.get(`${COURSE_SERVICE_URL}/api/courses/${id}/`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch course');
      }
    },

    studentWithCourses: async (_, { id }) => {
      try {
        const response = await axios.get(`${STUDENT_SERVICE_URL}/students/${id}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch student with courses');
      }
    }
  },

  Student: {
    university: async (parent) => {
      if (parent.universityId) {
        try {
          const response = await axios.get(
            `${STUDENT_SERVICE_URL}/universities/${parent.universityId}`
          );
          return response.data;
        } catch (error) {
          return null;
        }
      }
      return null;
    }
  },

  StudentWithCourses: {
    university: async (parent) => {
      if (parent.universityId) {
        try {
          const response = await axios.get(
            `${STUDENT_SERVICE_URL}/universities/${parent.universityId}`
          );
          return response.data;
        } catch (error) {
          return null;
        }
      }
      return null;
    },

    courses: async (parent) => {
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
  },

  Mutation: {
    createStudent: async (_, args) => {
      try {
        const response = await axios.post(`${STUDENT_SERVICE_URL}/students`, args);
        return response.data;
      } catch (error) {
        throw new Error('Failed to create student');
      }
    },

    updateStudent: async (_, args) => {
      try {
        const { id, ...updateData } = args;
        const response = await axios.put(
          `${STUDENT_SERVICE_URL}/students/${id}`,
          updateData
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to update student');
      }
    },

    deleteStudent: async (_, { id }) => {
      try {
        await axios.delete(`${STUDENT_SERVICE_URL}/students/${id}`);
        return true;
      } catch (error) {
        return false;
      }
    },

    createUniversity: async (_, args) => {
      try {
        const response = await axios.post(`${STUDENT_SERVICE_URL}/universities`, args);
        return response.data;
      } catch (error) {
        throw new Error('Failed to create university');
      }
    },

    updateUniversity: async (_, args) => {
      try {
        const { id, ...updateData } = args;
        const response = await axios.put(`${STUDENT_SERVICE_URL}/universities/${id}`, updateData);
        return response.data;
      } catch (error) {
        throw new Error('Failed to update university');
      }
    },

    deleteUniversity: async (_, { id }) => {
      try {
        await axios.delete(`${STUDENT_SERVICE_URL}/universities/${id}`);
        return true;
      } catch (error) {
        return false;
      }
    },

    createCourse: async (_, args) => {
      try {
        // Django endpoint: /api/courses/add/
        const response = await axios.post(`${COURSE_SERVICE_URL}/api/courses/add/`, args);
        return response.data;
      } catch (error) {
        console.error('Error creating course:', error.message);
        throw new Error('Failed to create course');
      }
    },

    updateCourse: async (_, args) => {
      try {
        const { id, ...updateData } = args;
        // Django endpoint: /api/courses/<id>/update/
        const response = await axios.put(`${COURSE_SERVICE_URL}/api/courses/${id}/update/`, updateData);
        return response.data;
      } catch (error) {
        console.error('Error updating course:', error.message);
        throw new Error('Failed to update course');
      }
    },

    deleteCourse: async (_, { id }) => {
      try {
        // Django endpoint: /api/courses/<id>/delete/
        await axios.delete(`${COURSE_SERVICE_URL}/api/courses/${id}/delete/`);
        return true;
      } catch (error) {
        console.error('Error deleting course:', error.message);
        return false;
      }
    },

    enrollStudent: async (_, { studentId, courseId }) => {
      try {
        await axios.post(
          `${COURSE_SERVICE_URL}/api/courses/enroll/`,
          { student_id: studentId, course_id: courseId }
        );
        return true;
      } catch (error) {
        return false;
      }
    },

    translate: async (_, { text, target }) => {
      try {
        // Call chatbot service directly to avoid Gateway issues
        const response = await axios.post('http://localhost:8002/api/translate/', { text, target });
        return response.data;
      } catch (error) {
        console.error('Error translating text:', error.message);
        throw new Error('Failed to translate text');
      }
    },

    summarize: async (_, { text }) => {
      try {
        // Call chatbot service directly to avoid Gateway issues
        const response = await axios.post('http://localhost:8002/api/summarize/', { text });
        return response.data;
      } catch (error) {
        console.error('Error summarizing text:', error.message);
        throw new Error('Failed to summarize text');
      }
    }
  }
};

// Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start server
async function startServer() {
  await server.start();

  app.use(
    '/graphql',
    cors({
      origin: ['http://localhost:3000', 'http://localhost:8080', 'http://localhost:5173', 'http://localhost:4173'],
      credentials: true
    }),
    bodyParser.json(),
    expressMiddleware(server)
  );

  app.get('/health', (req, res) => {
    res.json({
      status: 'GraphQL service is running',
      timestamp: new Date().toISOString()
    });
  });

  app.listen(PORT, () => {
    console.log(`🚀 GraphQL Server running on http://localhost:${PORT}/graphql`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  });
}

startServer();