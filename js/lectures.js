/**
 * Lecture Data Store
 * ------------------
 * Each lecture supports two video sources: Google Drive or YouTube (Unlisted).
 * Set the "source" field to "drive" or "youtube" for each lecture.
 *
 * ─── GOOGLE DRIVE ───
 *   1. Upload the video to Google Drive
 *   2. Right-click → Share → "Anyone with the link" → Viewer
 *   3. Copy the link: https://drive.google.com/file/d/FILE_ID/view
 *   4. Set source: "drive" and videoId: "FILE_ID"
 *
 * ─── YOUTUBE (Unlisted) ───
 *   1. Upload video to YouTube → set visibility to "Unlisted"
 *   2. Copy the video URL: https://www.youtube.com/watch?v=VIDEO_ID
 *   3. Set source: "youtube" and videoId: "VIDEO_ID"
 *   Note: Unlisted videos won't appear in search or on your channel.
 *
 * You can mix sources — some lectures from Drive, others from YouTube.
 */

var COURSE_NAME = "Java Full Stack Development";
var COURSE_INSTRUCTOR = "UpDevix";

/**
 * Supported source values: "drive" | "youtube"
 */
var lectures = [
  {
    id: 1,
    title: "Introduction to Java",
    description: "Getting started with Java programming language, setup and first program.",
    duration: "15:30",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_1"
  },
  {
    id: 2,
    title: "Java Basics & Syntax",
    description: "Variables, data types, operators and basic syntax of Java.",
    duration: "22:45",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_2"
  },
  {
    id: 3,
    title: "OOP Concepts",
    description: "Object-Oriented Programming - Classes, Objects, Inheritance, Polymorphism.",
    duration: "28:10",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_3"
  },
  {
    id: 4,
    title: "Exception Handling",
    description: "Try-catch blocks, custom exceptions, and best practices.",
    duration: "18:20",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_4"
  },
  {
    id: 5,
    title: "Collections Framework",
    description: "ArrayList, HashMap, LinkedList and other collection types.",
    duration: "25:00",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_5"
  },
  {
    id: 6,
    title: "Spring Boot Fundamentals",
    description: "Introduction to Spring Boot framework and project setup.",
    duration: "30:15",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_6"
  },
  {
    id: 7,
    title: "REST APIs with Spring",
    description: "Building RESTful web services with Spring Boot.",
    duration: "35:40",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_7"
  },
  {
    id: 8,
    title: "Database Integration",
    description: "Connecting Spring Boot with MySQL using JPA and Hibernate.",
    duration: "27:55",
    source: "youtube",
    videoId: "REPLACE_WITH_VIDEO_ID_8"
  }
];
