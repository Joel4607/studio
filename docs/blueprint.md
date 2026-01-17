# **App Name**: GeoAttend

## Core Features:

- Lecturer Authentication: Secure authentication for lecturers using Firebase Authentication.
- Student Authentication: Secure authentication for students using Firebase Authentication.
- Class Session Creation: Lecturers can create class sessions with a start time and duration.
- Dynamic QR Code Generation: Generate a dynamic QR code that refreshes every 30 seconds for active sessions.
- Lecturer GPS Anchor: Capture and store lecturer's GPS coordinates as the classroom anchor when the session starts.
- Student Attendance Marking: Students can scan the QR code to mark their attendance, capturing their GPS location.
- Attendance Validation: Use tool to Validate attendance based on student's GPS proximity (30-meter radius) to the lecturer's anchor coordinates and the QR token validity.
- Role-Based Access Control: Restrict student access to lecturer features.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel.
- Background color: Light gray (#F0F2F5), a very pale variation on the primary hue.
- Accent color: Purple (#7E57C2), offering an analogous contrast to the primary, enhancing focus on interactive elements.
- Body and headline font: 'PT Sans', a modern yet warm sans-serif suitable for all text elements.
- Use Material Design icons for a consistent and recognizable UI.
- Implement a clean and organized layout following Material Design 3 guidelines.
- Use subtle animations for QR code scanning and attendance confirmation to enhance user experience.