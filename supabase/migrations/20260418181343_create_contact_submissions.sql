/*
  # Create Contact Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text, required) - full name of the person submitting
      - `email` (text, required) - contact email
      - `phone` (text) - optional phone number
      - `case_type` (text) - type of legal matter (criminal, family, business, other)
      - `message` (text, required) - details of legal matter
      - `created_at` (timestamptz) - submission timestamp

  2. Security
    - Enable RLS on `contact_submissions` table
    - Allow anonymous users to INSERT (public contact form)
    - Prevent public read access to protect client privacy
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  case_type text DEFAULT 'other',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    name <> '' AND email <> '' AND message <> ''
  );
