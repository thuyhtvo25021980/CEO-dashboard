export default function SubTabs({ 
  tabs = [], 
  activeTab, 
  onChange,
  className = ''
}) {
  return (
    <div className={`mb-6 ${className}`}>
      <div className="flex overflow-x-auto no-scrollbar border-b border-border-subtle">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                whitespace-nowrap py-3 px-4 font-medium text-sm transition-colors relative
                ${isActive ? 'text-teal-light' : 'text-text-muted hover:text-text-primary'}
              `}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-teal-light rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Title and Description of Active Tab */}
      {tabs.map((tab) => {
        if (tab.id === activeTab && (tab.title || tab.description)) {
          return (
            <div key={`desc-${tab.id}`} className="mt-4">
              {tab.title && <h2 className="text-xl font-bold text-text-primary">{tab.title}</h2>}
              {tab.description && <p className="text-text-secondary mt-1">{tab.description}</p>}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
