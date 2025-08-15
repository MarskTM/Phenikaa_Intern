const AuthLayout: React.FC<any> = ({ children: Children }: any) => {
  return (
    <div className="w-[100vw] h-[900px] xl:pt-[3%]">
      <div
        className="md:w-auto xl:w-[85%] 2xl:w-[70%] 
        h-[90%] 
        m-auto 
        flex xl:flex-row md:flex-col 
        rounded-md bg-violet-50 shadow-2xl shadow-violet-300
        relative z-5"
      >
        <div className="w-[65%] h-full rounded-l-md z-1">
          <Children />
        </div>
        <div
          className="
          xl:w-[35%] xl:h-[95%] xl:rounded-r-md xl:bg-gradient-to-b xl:from-indigo-200 xl:static
          md:w-full md:h-[5rem] md:absolute md:rounded-t-md 
          z-0
          "
        >
          <img
            className="
            xl:w-[20rem] xl:h-auto mt-[14rem] xl:opacity-90 
            md:opacity-20 md:w-[20rem] md:h-auto 
            m-auto
            bg-cover"
            src="https://cdn.haitrieu.com/wp-content/uploads/2021/11/Logo-DH-Phenikaa-V-Wh.png"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
