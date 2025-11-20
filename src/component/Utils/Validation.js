import { z } from 'zod';
import { parsePhoneNumber } from 'react-phone-number-input';
// Password regex to check for uppercase, lowercase, number, and special character
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


// Signup Schema
export const signupSchema = z.object({
  role: z.enum(['USER','EXPERT'], { required_error: 'Please select a role' }), // Role selection required
  firstName: z.string().min(1, 'First name is required'), // First name required
  lastName: z.string().min(1, 'Last name is required'), // Last name required
  email: z.string().email('Enter a valid email').min(1, 'Email is required'), // Valid email required
  password: z.string()
    .min(8, 'Password must be at least 8 characters') // Minimum length
    .refine(
      (val) => passwordRegex.test(val),
      {
        message: 'Password must include uppercase, lowercase, number, and special character',
      }
    ),
  phoneNumber: z.string().min(13, 'Phone number must be at least 10 digits'), // Phone number min 10 chars
  privacyPolicy: z.boolean().refine(val => val === true, { message: 'Please accept the privacy policy' }), // Checkbox must be true
});



// Login Schema
export const loginSchema = z.object({
  email: z.string().email("Enter a valid email").min(1, "Email is required"),
  password: z.string().min(7, "Password must be at least 8 characters"),
  role: z.enum(["USER", "EXPERT"], {
    errorMap: () => ({ message: "Please select a role" }),
  }),
});

// TellUs Schema
export const tellUsSchema = z.object({
  occupation: z.string().min(1, "Please select an occupation"), // String, empty nahi allowed
  ageGroup: z.string().min(1, "Please select an age group"), // String, empty nahi allowed
  location: z.string().min(1, "Location is required"), // Location required
  interests: z.array(z.string()).min(1, "Please select at least one interest"), // At least one interest required
});


// Expert Verification Schema
export const expertVerificationSchema = z.object({
 certificate: z
  .any()
  .refine(
    (file) => file instanceof File,
    { message: "Please upload a certificate file" }
  ),
  // occupation: z.string().min(1, "Please select an occupation"),
  // ageGroup: z.string().min(1, "Please select an age group"),
  // location: z.string().min(1, "Location is required"),
  // interests: z.array(z.string()).min(1, "Please select at least one interest"),
});


// Zod schema for OTP validation
export const otpSchema = z.object({
  otp: z
    .string()
    .length(4, "OTP must be exactly 4 digits")
    .regex(/^\d{4}$/, "OTP must contain only digits"),
});


// forgate password schema

// 📞 Phone regex: 10 digits only
const phoneRegex = /^[0-9]{10}$/;

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email or Phone is required")
    .refine(
      (value) =>
        z.string().email().safeParse(value).success || phoneRegex.test(value),
      {
        message: "Enter a valid email or 10-digit phone number",
      }
    ),
});

// change password schema
export const changePasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must include at least one uppercase letter")
      .regex(/[a-z]/, "Must include at least one lowercase letter")
      .regex(/[0-9]/, "Must include at least one number")
      .regex(/[@$!%*?&]/, "Must include one special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });


// New Schema for Edit Profile
export const editProfileSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50, "First name is too long"),
  lastName: z.string().min(1, "Last name is required").max(50, "Last name is too long"),
  email: z
    .string()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")), // Allow empty string for optional email
  phone: z
  .string()
  .refine(
    (value) => value === "" || (value.length >= 13 && value.match(/^\+\d{1,3}\d{6,14}$/)),
    {
      message: "Phone number must include country code and be 10-15 digits",
    }
  ),
  
  about: z.string().min(1, "About section is required").max(500, "About section is too long"),
  avatar: z
    .any()
    .optional()
    .refine((file) => !file || file instanceof File, {
      message: "Avatar must be a valid image file",
    }),
  coverImage: z
    .any()
    .optional()
    .refine((file) => !file || file instanceof File, {
      message: "Cover image must be a valid image file",
    }),
});



// schema for profile change password

// Schema for Change Password
export const profilechangePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required")
      .trim(),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[0-9]/, "Password must include at least one number")
      .regex(/[@$!%*?&]/, "Password must include at least one special character (@$!%*?&)")
      .trim(),
    confirmPassword: z
      .string()
      .min(1, "Please confirm your password")
      .trim(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from the current password",
    path: ["newPassword"],
  });



// Contact Us Schema
export const contactUsSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(100, "Full name is too long"),
  email: z.string().email("Enter a valid email").min(1, "Email is required"),
  JoinAs: z.enum(["EXPERT", "USER", "INVESTOR"], {
    errorMap: () => ({ message: "Please select a role" }),
  }),
  message: z.string().min(1, "Message is required").max(1000, "Message is too long"),
});


export const formSchema = z.object({
  type: z.string().nonempty("Document type is required"), // Updated from dataType to type
  file: z
    .instanceof(File)
    .refine(
      (file) => ["image/jpeg", "image/png", "application/pdf"].includes(file.type),
      "Only JPG, PNG, or PDF files are allowed"
    )
    .refine((file) => file.size <= 5 * 1024 * 1024, "File size must be less than 5MB"),
});



export const ideaShareSchema = z.object({
  domainId: z.string({ required_error: "Domain is required" }).nonempty("Domain is required"),
  title: z.string().min(1, "Title is required").max(100, "Title must be under 100 characters"),
  description: z.string().min(1, "Description is required").max(1000, "Description must be under 1000 characters"),
  files: z
    .array(z.instanceof(File))
    .optional(),  // ✅ If files are optional
  postType: z.string().default("NORMALPOST").refine((val) => val === "NORMALPOST", {
    message: "Post type must be NORMALPOST",
  }),
});




export const sponsoredFormSchema = z.object({
  targetAgeGroup: z.string().min(1, "Age group is required"),
  postDurationDays: z.string().min(1, "Post duration is required"),
  targetLocations: z.string().min(1, "Location is required"),
  targetAudience: z.array(z.string()).min(1, "At least one audience is required"),
  isExpertOnly: z.boolean(),
});



export const paymentFormSchema = z.object({
  cardNumber: z.string().min(16, "Card number must be 16 digits"),
  cardName: z.string().min(1, "Card name is required"),
  cvv: z.string().min(3, "CVV must be 3 digits").max(4),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry must be MM/YY format"),
});