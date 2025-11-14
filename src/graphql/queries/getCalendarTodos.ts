import { gql } from '@apollo/client';

export const GET_TODOS_FOR_MONTH = gql`
  query GetTodosForMonth($userId: ID!, $date: ISO8601DateTime!) {
    tasksForMonth(userId: $userId, date: $date) {
      id
      title
      description
      status
      dueOn
      createdAt
      updatedAt
    }
  }
`;
