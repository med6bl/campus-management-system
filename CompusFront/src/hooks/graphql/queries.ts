import { gql } from '@apollo/client';

export const GET_STUDENTS = gql`
  query GetStudents {
    students {
      id
      firstName
      lastName
      email
      university {
        id
        name
        location
      }
    }
  }
`;

export const GET_UNIVERSITIES = gql`
  query GetUniversities {
    universities {
      id
      name
      location
    }
  }
`;

export const GET_COURSES = gql`
  query GetCourses {
    courses {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

export const GET_ENROLLMENTS = gql`
  query GetEnrollments {
    enrollments {
      id
      student {
        id
        firstName
        lastName
        email
      }
      course {
        id
        name
        instructor
      }
    }
  }
`;

export const SEARCH_STUDENTS = gql`
  query SearchStudents($searchTerm: String) {
    searchStudents(name: $searchTerm) {
      id
      firstName
      lastName
      email
      university {
        name
      }
    }
  }
`;