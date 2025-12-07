function Head() {
  return (
    <div className="flex items-center space-x-70">
      <p className="text-3xl font-extrabold tracking-wide  dark:text-blue-400">
        Kazi-Connect
      </p>

      <nav className="flex items-center space-x-10 text-[20px] font-medium">
        {["All", "Tech", "Market", "Design", "Other"].map((item) => (
          <p key={item} className="cursor-pointer relative group">
            {item}
            <span
              className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 
              group-hover:w-full transition-all duration-300"
            ></span>
          </p>
        ))}
      </nav>
    </div>
  );
}

export default Head;
