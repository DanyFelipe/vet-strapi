import RegisterForm from "@/features/auth/components/RegisterForm";
import AuthModal from "@/features/auth/components/AuthModal";

export default function RegisterIntercepted() {
    return (
        <AuthModal>
            <RegisterForm />
        </AuthModal>
    );
}
