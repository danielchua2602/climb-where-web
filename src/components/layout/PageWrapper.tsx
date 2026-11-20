interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return <main className="flex flex-1 flex-col px-6 py-6">{children}</main>;
};

export default PageWrapper;
