const PageHeader = ({
    title,
    subtitle,
    actionText,
    onAction,
    icon: Icon,
  }) => {
    return (
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* gauche */}
        <div>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Icon size={24} />
              </div>
            )}
  
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                {title}
              </h1>
  
              {subtitle && (
                <p className="text-sm md:text-base text-gray-500 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
  
        {/* droite */}
        {actionText && (
          <button
            onClick={onAction}
            className="
              px-5 py-3
              rounded-2xl
              bg-orange-500
              hover:bg-orange-600
              text-white
              font-medium
              shadow-md
              hover:shadow-lg
              transition-all
              active:scale-95
            "
          >
            {actionText}
          </button>
        )}
      </div>
    );
  };
  
  export default PageHeader;