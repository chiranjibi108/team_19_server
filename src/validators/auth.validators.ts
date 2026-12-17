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