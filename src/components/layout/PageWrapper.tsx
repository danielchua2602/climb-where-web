interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <main className="flex justify-center">
      <div className="w-full px-4 py-8">{children}</div>
    </main>
  );
};

export default PageWrapper;
