

import z from "zod";

//login
export const loginSchema = z.object({
  params: z.object({}).default({}),
  body: z.object({
    email: z.email({
      error: (issue) =>
        issue.input === undefined
          ? "email is required"
          : "invalid email format",
    }),
    password: z.string({
      error: (issue) =>
        issue.input === undefined
          ? "password is required"
          : "password must be string",
     }),
  }),
  query: z.object({}).default({}),
});

export const registerSchema = z.object({
    params:z.object({}).default({}),

    body: z.object({
        full_name: z.string({
            error: (issue) =>
                 issue.input === undefined ? "Full name is required" : "Full name must be string",
        }),
        email:z.email({
            error:(issue) =>
                issue.input ===undefined ? "Email is required":"Invalid email format",
        }),
        password:z.string({
            error:(issue) =>
                issue.input === undefined ? "Password is required" : "Password must be string",
        }),
        phone:z.string({
            error: (issue) =>
                issue.input === undefined ? "Phone is required":"Phone must be string",
        })
    }),

    query:z.object({}).default({}),
})

export const changePasswordSchema = z.object({
    params: z.object({}).default({}),

    body: z.object({
       old_password:z.string({
           error: (issue)=>
                  issue.input===undefined?"old_password is required":"old_password must be string"
       }),

       new_password:z.string({
          error:(issue)=>
            issue.input===undefined?"new_password is required":"new_password must be string",
       }),
    }),
    query:z.object({}).default({}),

});

export const getProfileSchema = z.object({
    params:z.object({
        id:z.string({
           error:(issue)=>
              issue.input===undefined?"User ID is required":"User ID must be string",
        }),
    }),

    body:z.object({}).default({}),

    query:z.object({}).default({}),
});

export const otpGenerateSchema = z.object({
     params:z.object({}).default({}),

     body: z.object({
         email:z.email({
            error:(issue)=>
              issue.input===undefined?"Email is required":"Invalid email format",
         }),
     }),
     query:z.object({}).default({}),
});

export const verifyOtpPasswordSchema = z.object({
     params:z.object({}).default({}),
     body:z.object({
         email:z.email({
              error:(issue)=>
                 issue.input===undefined?"Email is required":"Invalid email format",
         }),
         otp:z.string({
             error:(issue)=>
              issue.input===undefined?"OTP is required":"OTP must be string",
            }).length(6,"OTP must be exactly 6 digits").regex(/^\d{6}$/,"OTP must contain only numbers"),
         }),

         query:z.object({}).default({}),

});

export const resetPasswordSchema= z.object({
     params:z.object({}).default({}),
     body:z.object({
          email:z.email({
              error:(issue)=>
                 issue.input===undefined?"Email is required":"Invalid email format",
          }),
          new_password:z.string({
             error:(issue)=>
              issue.input===undefined?"New password is required":"New password must be string",
          }).min(8,"Password must be at least 8 characters"),
     }),

     query:z.object({}).default({}),
});