"use client"
import { signUp } from "@/auth-client";
import { useForm } from "react-hook-form";


interface EmailFormProps {
    email: string,
    name: string,
    password: string
}
function SignUpForm() {
    const form = useForm<EmailFormProps>({
        defaultValues: {
            email: "",
            name: "",
            password: ""
        }
    })
    async function handleEmailSignup(formdata) {
        const { email, password, name } = formdata
        const { data, error } = await signUp.email({
            email,
            password,
            name,
            callbackURL: "/d"
        })
    }
    return (
        <form action={form.handleSubmit(handleEmailSignup)}>
            <div>
                <input {...form.register("name")} />
                <input {...form.register("email")} type="email" />
                <input {...form.register("password")} type="password" />
            </div>
        </form>
    );
}

export default SignUpForm;
