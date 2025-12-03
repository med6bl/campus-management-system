import { gql } from '@apollo/client';

export const TRANSLATE_TEXT = gql`
  mutation Translate($text: String!, $target: String!) {
    translate(text: $text, target: $target) {
      translation
      error
    }
  }
`;

export const SUMMARIZE_TEXT = gql`
  mutation Summarize($text: String!) {
    summarize(text: $text) {
      summary
      error
    }
  }
`;
export const CREATE_STUDENT = gql`
  mutation CreateStudent(
    $firstName: String!
    $lastName: String!
    $email: String!
    $universityId: ID
  ) {
    createStudent(
      firstName: $firstName
      lastName: $lastName
      email: $email
      universityId: $universityId
    ) {
      id
      firstName
      lastName
      email
      university {
        id
        name
      }
    }
  }
`;

export const UPDATE_STUDENT = gql`
  mutation UpdateStudent(
    $id: ID!
    $firstName: String
    $lastName: String
    $email: String
    $universityId: ID
  ) {
    updateStudent(
      id: $id
      firstName: $firstName
      lastName: $lastName
      email: $email
      universityId: $universityId
    ) {
      id
      firstName
      lastName
      email
      university {
        id
        name
      }
    }
  }
`;

export const DELETE_STUDENT = gql`
  mutation DeleteStudent($id: ID!) {
    deleteStudent(id: $id)
  }
`;

export const CREATE_UNIVERSITY = gql`
  mutation CreateUniversity($name: String!, $location: String!) {
    createUniversity(name: $name, location: $location) {
      id
      name
      location
    }
  }
`;

export const UPDATE_UNIVERSITY = gql`
  mutation UpdateUniversity($id: ID!, $name: String, $location: String) {
    updateUniversity(id: $id, name: $name, location: $location) {
      id
      name
      location
    }
  }
`;

export const DELETE_UNIVERSITY = gql`
  mutation DeleteUniversity($id: ID!) {
    deleteUniversity(id: $id)
  }
`;

export const CREATE_COURSE = gql`
  mutation CreateCourse(
    $name: String!
    $instructor: String!
    $category: String!
    $schedule: String!
  ) {
    createCourse(
      name: $name
      instructor: $instructor
      category: $category
      schedule: $schedule
    ) {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

export const UPDATE_COURSE = gql`
  mutation UpdateCourse(
    $id: ID!
    $name: String
    $instructor: String
    $category: String
    $schedule: String
  ) {
    updateCourse(
      id: $id
      name: $name
      instructor: $instructor
      category: $category
      schedule: $schedule
    ) {
      id
      name
      instructor
      category
      schedule
    }
  }
`;

export const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`;

export const ENROLL_STUDENT = gql`
  mutation EnrollStudent($studentId: ID!, $courseId: ID!) {
    enrollStudent(studentId: $studentId, courseId: $courseId) {
      id
      student {
        id
        firstName
        lastName
      }
      course {
        id
        name
      }
      enrollmentDate
    }
  }
`;