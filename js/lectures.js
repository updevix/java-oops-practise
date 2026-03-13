/**
 * Lecture Data Store
 * ------------------
 * To add your own videos:
 *   1. Upload the video to Google Drive
 *   2. Right-click → Share → "Anyone with the link" → Viewer
 *   3. Copy the link: https://drive.google.com/file/d/FILE_ID/view
 *   4. Paste the FILE_ID below in the videoId field
 *
 * Example link:  https://drive.google.com/file/d/1A2B3C4D5E/view
 * The FILE_ID is: 1A2B3C4D5E
 */

const COURSE_NAME = "Java Full Stack Development";
const COURSE_INSTRUCTOR = "UpDevix";

const lectures = [
  {
    id: 1,
    title: "Introduction to Java",
    description: "Getting started with Java programming language, setup and first program.",
    duration: "15:30",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_1"
  },
  {
    id: 2,
    title: "Java Basics & Syntax",
    description: "Variables, data types, operators and basic syntax of Java.",
    duration: "22:45",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_2"
  },
  {
    id: 3,
    title: "OOP Concepts",
    description: "Object-Oriented Programming - Classes, Objects, Inheritance, Polymorphism.",
    duration: "28:10",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_3"
  },
  {
    id: 4,
    title: "Exception Handling",
    description: "Try-catch blocks, custom exceptions, and best practices.",
    duration: "18:20",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_4"
  },
  {
    id: 5,
    title: "Collections Framework",
    description: "ArrayList, HashMap, LinkedList and other collection types.",
    duration: "25:00",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_5"
  },
  {
    id: 6,
    title: "Spring Boot Fundamentals",
    description: "Introduction to Spring Boot framework and project setup.",
    duration: "30:15",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_6"
  },
  {
    id: 7,
    title: "REST APIs with Spring",
    description: "Building RESTful web services with Spring Boot.",
    duration: "35:40",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_7"
  },
  {
    id: 8,
    title: "Database Integration",
    description: "Connecting Spring Boot with MySQL using JPA and Hibernate.",
    duration: "27:55",
    videoId: "REPLACE_WITH_DRIVE_FILE_ID_8"
  }
];
