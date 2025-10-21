interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return <main className="overflow-y-auto flex-1">{children}</main>;
};

export default PageWrapper;
