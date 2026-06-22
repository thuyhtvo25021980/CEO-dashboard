import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Filter, ChevronDown } from 'lucide-react';

const PRODUCT_HIERARCHY = {
  'Beverage': {
    'Water': {
      'Dr. Muối': {
        'Dr. Muối Original': {
          'Purified': {
            'Premium': ['Dr. Muối 500ml', 'Dr. Muối 1.5L'],
            'Standard': ['Dr. Muối 330ml']
          }
        }
      }
    },
    'CSD': {
      'Local Brand': {
        'Classic CSD': {
          'Regular': {
            'Can': ['CSD Can 330ml'],
            'Bottle': ['CSD Bottle 1.5L']
          }
        }
      }
    },
    'ED (Energy Drink)': {
      'Monster': {
        'Monster Energy': {
          'Original': {
            'Standard': ['Monster 250ml', 'Monster 330ml']
          },
          'Ultra': {
            'Sugar Free': ['Monster Ultra White', 'Monster Ultra Red']
          }
        }
      }
    },
    'Tea': {
      'Oolong': {
        'Tea Plus': {
          'Sweetened': {
            'Bottle': ['Tea Plus 455ml', 'Tea Plus 1L']
          }
        }
      }
    },
    'Flavored Water': {
      'Good Mood': {
        'Fruit Flavor': {
          'Citrus': {
            'Bottle': ['Good Mood Lemon 455ml']
          }
        }
      }
    }
  },
  'Convenient Food': {
    'Instant Noodle': {
      'Hảo Hảo': {
        'Hảo Hảo Classic': {
          'Spicy & Sour': {
            'Packet': ['Hảo Hảo Tôm Chua Cay 75g'],
            'Cup': ['Hảo Hảo Ly 67g']
          }
        }
      },
      'Omachi': {
        'Omachi Potato': {
          'Spaghetti': {
            'Packet': ['Omachi Sốt Vang 80g'],
            'Bowl': ['Omachi Bowl Xốt Bò Hầm']
          }
        }
      }
    },
    'Porridge (Cháo)': {
      'Sunext': {
        'Cháo Tổ Yến': {
          'Thịt Bằm': {
            'Gói': ['Cháo Yến Thịt Bằm 50g'],
            'Ly': ['Cháo Yến Ly 60g']
          },
          'Gà': {
            'Gói': ['Cháo Yến Gà 50g']
          }
        }
      }
    }
  },
  'Dairy': {
    'Milk': {
      'Vinamilk': {
        '100% Fresh Milk': {
          'Sweetened': {
            'Carton': ['VNM 110ml', 'VNM 180ml', 'VNM 1L']
          }
        }
      }
    }
  },
  'Cafe': {
    'Instant Coffee': {
      'G7': {
        '3 in 1': {
          'Regular': {
            'Box': ['G7 Box 18 sticks'],
            'Bag': ['G7 Bag 50 sticks']
          }
        }
      }
    }
  },
  'Confectionery': {
    'Biscuit': {
      'Cosy': {
        'Marie': {
          'Original': {
            'Box': ['Cosy Marie 150g']
          }
        }
      }
    }
  },
  'Seasoning': {
    'Fish Sauce': {
      'Nam Ngư': {
        'Classic': {
          'Premium': {
            'Bottle': ['Nam Ngư 500ml', 'Nam Ngư 750ml']
          }
        }
      }
    }
  }
};

export default function GlobalProductFilter() {
  const { language, productFilter, setProductFilter } = useTheme();

  // Helper to get options recursively
  const getOptions = (levelIndex) => {
    const filters = [
      productFilter.category,
      productFilter.subCategory,
      productFilter.brand,
      productFilter.subBrand,
      productFilter.segment,
      productFilter.subSegment
    ];
    
    let currentNodes = [PRODUCT_HIERARCHY];
    
    for (let i = 0; i < levelIndex; i++) {
      let nextNodes = [];
      const filterValues = filters[i];
      for (const node of currentNodes) {
        if (!node) continue;
        if (filterValues.includes('all')) {
          if (!Array.isArray(node)) {
            Object.values(node).forEach(child => {
              if (child) nextNodes.push(child);
            });
          }
        } else {
          filterValues.forEach(val => {
            if (node[val]) nextNodes.push(node[val]);
          });
        }
      }
      currentNodes = nextNodes;
    }
    
    const options = new Set();
    for (const node of currentNodes) {
      if (!node) continue;
      if (Array.isArray(node)) {
        node.forEach(item => options.add(item));
      } else {
        Object.keys(node).forEach(key => options.add(key));
      }
    }
    
    return Array.from(options).sort();
  };

  const categories = getOptions(0);
  const subCategories = getOptions(1);
  const brands = getOptions(2);
  const subBrands = getOptions(3);
  const segments = getOptions(4);
  const subSegments = getOptions(5);
  const skus = getOptions(6);

  const updateFilter = (level, valueArray) => {
    const levels = ['category', 'subCategory', 'brand', 'subBrand', 'segment', 'subSegment', 'sku'];
    const levelIndex = levels.indexOf(level);

    setProductFilter(prev => {
      const next = { ...prev };
      next[level] = valueArray;

      // Reset all children to ['all'] because paths are ambiguous now
      for (let i = levelIndex + 1; i < levels.length; i++) {
        next[levels[i]] = ['all'];
      }

      return next;
    });
  };

  return (
    <div className="bg-surface border-b border-border-subtle px-2 py-1.5 sm:px-4 sm:py-2 flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
      <div className="flex items-center gap-1.5 text-text-muted shrink-0 mr-0.5 sm:mr-1">
        <Filter size={14} />
        <span className="text-xs font-semibold uppercase">{language === 'vi' ? 'Bộ lọc SP' : 'Product'}</span>
      </div>

      <Select level="category" value={productFilter.category} options={categories} label="Cat" onChange={updateFilter} />
      <Select level="subCategory" value={productFilter.subCategory} options={subCategories} label="Sub-Cat" onChange={updateFilter} />
      <Select level="brand" value={productFilter.brand} options={brands} label="Brand" onChange={updateFilter} />
      <Select level="subBrand" value={productFilter.subBrand} options={subBrands} label="Sub-Brand" onChange={updateFilter} />
      <Select level="segment" value={productFilter.segment} options={segments} label="Segment" onChange={updateFilter} />
      <Select level="subSegment" value={productFilter.subSegment} options={subSegments} label="Sub-Seg" onChange={updateFilter} />
      <Select level="sku" value={productFilter.sku} options={skus} label="SKU" onChange={updateFilter} />
    </div>
  );
}

function Select({ level, value, options, label, onChange }) {
  const { language } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt) => {
    let newVal = [...value];
    if (opt === 'all') {
      newVal = ['all'];
    } else {
      newVal = newVal.filter(v => v !== 'all');
      if (newVal.includes(opt)) {
        newVal = newVal.filter(v => v !== opt);
      } else {
        newVal.push(opt);
      }
      if (newVal.length === 0) newVal = ['all'];
    }
    onChange(level, newVal);
  };

  const displayValue = value.includes('all') 
    ? (language === 'vi' ? 'Tất cả' : 'All')
    : (value.length > 1 ? `${value.length} selected` : value[0]);

  return (
    <div className="relative flex items-center gap-1 bg-surface-card border border-border-subtle rounded-md px-2 py-1 shrink-0" ref={containerRef}>
      <span className="text-[10px] text-text-muted hidden sm:inline">{label}:</span>
      <div 
        className="bg-transparent text-xs font-bold text-text-primary cursor-pointer flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
        style={{ minWidth: '60px', maxWidth: '120px' }}
      >
        <span className="truncate mr-1">{displayValue}</span>
        <ChevronDown size={12} className="text-text-muted shrink-0" />
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-surface-card border border-border-subtle rounded-md shadow-xl z-50 max-h-60 overflow-y-auto">
          <div 
            className="px-3 py-2 text-xs cursor-pointer hover:bg-surface flex items-center gap-2"
            onClick={() => handleSelect('all')}
          >
            <input type="checkbox" checked={value.includes('all')} readOnly className="accent-teal-brand cursor-pointer" />
            <span className={value.includes('all') ? 'font-bold text-text-primary' : 'text-text-primary'}>{language === 'vi' ? 'Tất cả' : 'All'}</span>
          </div>
          {options.map(opt => (
            <div 
              key={opt}
              className="px-3 py-2 text-xs cursor-pointer hover:bg-surface flex items-center gap-2 border-t border-border-subtle"
              onClick={() => handleSelect(opt)}
            >
              <input type="checkbox" checked={value.includes(opt)} readOnly className="accent-teal-brand cursor-pointer" />
              <span className="text-text-primary">{opt}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
