-- Seed data: Demo course with modules and lessons
-- This script creates a demo course for testing

-- First, create a demo course
INSERT INTO courses (id, title, slug, description, published)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Introduction to Web Development',
  'introduction-to-web-development',
  'Learn the fundamentals of web development including HTML, CSS, and JavaScript. Perfect for beginners who want to start their journey in web development.',
  true
)
ON CONFLICT (id) DO NOTHING;

-- Create modules for the course
INSERT INTO modules (id, course_id, title, "order")
VALUES
  ('00000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000001', 'Getting Started', 1),
  ('00000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000001', 'HTML Basics', 2)
ON CONFLICT (id) DO NOTHING;

-- Create lessons for module 1
INSERT INTO lessons (id, module_id, title, "order", video_url, content)
VALUES
  (
    '00000000-0000-0000-0000-000000000021',
    '00000000-0000-0000-0000-000000000011',
    'Welcome to the Course',
    1,
    'https://www.youtube.com/embed/dQw4w9WgXcQ', -- Replace with actual video URL
    'Welcome! In this course, you will learn the fundamentals of web development. We will start with the basics and gradually build up your skills.'
  ),
  (
    '00000000-0000-0000-0000-000000000022',
    '00000000-0000-0000-0000-000000000011',
    'Setting Up Your Development Environment',
    2,
    'https://www.youtube.com/embed/dQw4w9WgXcQ', -- Replace with actual video URL
    'Before we start coding, you need to set up your development environment. We will install the necessary tools and configure your workspace.'
  )
ON CONFLICT (id) DO NOTHING;

-- Create lessons for module 2
INSERT INTO lessons (id, module_id, title, "order", video_url, content)
VALUES
  (
    '00000000-0000-0000-0000-000000000023',
    '00000000-0000-0000-0000-000000000012',
    'HTML Structure and Elements',
    1,
    'https://www.youtube.com/embed/dQw4w9WgXcQ', -- Replace with actual video URL
    'HTML is the foundation of every web page. Learn about HTML structure, elements, and how to create semantic markup.'
  )
ON CONFLICT (id) DO NOTHING;

-- Note: Make sure to replace the video URLs with actual video URLs from your video provider
-- Examples:
-- YouTube: https://www.youtube.com/embed/VIDEO_ID
-- Vimeo: https://player.vimeo.com/video/VIDEO_ID
-- Mux: https://stream.mux.com/VIDEO_ID.m3u8
-- Cloudflare Stream: https://customer-CODE.cloudflarestream.com/VIDEO_ID/manifest/video.m3u8

