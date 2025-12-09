import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Welcome to Contact Manager</h1>
          <p className="mt-2 mb-2 text-gray-600 dark:text-gray-400">
            Manage your contacts easily, efficiently and securely.
          </p>
          <Image
            src="/contacts.jpg"
            alt="Contacts"
            width={300}
            height={300}
            loading="eager"
            className="mx-auto mt-6 mb-6 rounded-lg shadow-lg"
          />
        </div>
      </div>
      <div className="text-center">
        <div className="mt-2 text-gray-600 dark:text-gray-400">
          Start Managing your contacts today.
        </div>
      </div>
    </>
  );
}
