import { SignUpForm } from "@/components/sign-up-form";

export default function Page() {
  return (
    <div className="flex h-screen w-screen items-center justify-center p-6 md:p-10">
      <div className="">
        <SignUpForm />
      </div>
    </div>
  );
}
