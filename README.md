# XStudentEntryForm

React + Vite app where a teacher adds students (name, age, grade) and reviews the list.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- The form has `input[name="name"]`, `input[name="age"]` and `select[name="grade"]`.
- "Add Student" adds the student to the list and clears the form; "Clear" resets the fields.
- The list shows "No students added yet." when empty, and each student has a "Remove" button.

## Deploy (Vercel)

```bash
npx vercel --prod
```
