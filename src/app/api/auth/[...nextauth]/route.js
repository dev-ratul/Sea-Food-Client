import axios from "axios"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
    providers: [
        CredentialsProvider({
            // The name to display on the sign in form (e.g. 'Sign in with...')
            name: 'Credentials',
            // The credentials is used to generate a suitable form on the sign in page.
            // You can specify whatever fields you are expecting to be submitted.
            // e.g. domain, username, password, 2FA token, etc.
            // You can pass any HTML attribute to the <input> tag through the object.
            credentials: {
                email: { label: "Email", type: "email", placeholder: "Email" },
                password: { label: "Password", type: "password", placeholder: 'password' }
            },
            async authorize(credentials, req) {
                const {email, password}= credentials
                console.log(email, password)
                const res = await axios.get(`https://sea-food-server.vercel.app/users/${credentials.email}`)
                const user = res.data.data  // আসল ইউজার ডাটা
                console.log("USER_FOUND:", user)

                const ifPassOK = credentials.password == user.password
                if (ifPassOK) {
                    return user
                }
                return null

            }
        })
    ]
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }