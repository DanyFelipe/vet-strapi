import LoginForm from "@/features/auth/components/LoginForm";
import AuthModal from "@/features/auth/components/AuthModal";

export default function LoginIntercepted() {
    return (
        <AuthModal>
            <LoginForm />
        </AuthModal>
    );
}
