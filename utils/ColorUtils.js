export const getColorVariations = (baseColor) => {
  const colorMap = {
    'bg-purple-600': {
      gradient: 'from-purple-50 via-pink-50 to-purple-100',
      textGradient: 'from-purple-600 to-pink-600',
      ctaGradient: 'from-purple-600 to-pink-700',
      textColor: 'text-purple-600',
      bgLight: 'bg-purple-100',
      bgMedium: 'bg-purple-200/20',
      borderColor: 'border-purple-200',
      hoverColor: 'hover:bg-purple-50'
    },
    'bg-red-600': {
      gradient: 'from-red-50 via-orange-50 to-red-100',
      textGradient: 'from-red-600 to-orange-600',
      ctaGradient: 'from-red-600 to-orange-700',
      textColor: 'text-red-600',
      bgLight: 'bg-red-100',
      bgMedium: 'bg-red-200/20',
      borderColor: 'border-red-200',
      hoverColor: 'hover:bg-red-50'
    },
    'bg-green-600': {
      gradient: 'from-green-50 via-emerald-50 to-green-100',
      textGradient: 'from-green-600 to-emerald-600',
      ctaGradient: 'from-green-600 to-emerald-700',
      textColor: 'text-green-600',
      bgLight: 'bg-green-100',
      bgMedium: 'bg-green-200/20',
      borderColor: 'border-green-200',
      hoverColor: 'hover:bg-green-50'
    },
    'bg-blue-600': {
      gradient: 'from-blue-50 via-sky-50 to-blue-100',
      textGradient: 'from-blue-600 to-sky-600',
      ctaGradient: 'from-blue-600 to-sky-700',
      textColor: 'text-blue-600',
      bgLight: 'bg-blue-100',
      bgMedium: 'bg-blue-200/20',
      borderColor: 'border-blue-200',
      hoverColor: 'hover:bg-blue-50'
    },
    'bg-amber-600': {
      gradient: 'from-amber-50 via-yellow-50 to-amber-100',
      textGradient: 'from-amber-600 to-yellow-600',
      ctaGradient: 'from-amber-600 to-yellow-700',
      textColor: 'text-amber-600',
      bgLight: 'bg-amber-100',
      bgMedium: 'bg-amber-200/20',
      borderColor: 'border-amber-200',
      hoverColor: 'hover:bg-amber-50'
    },
    'bg-cyan-600': {
      gradient: 'from-cyan-50 via-teal-50 to-cyan-100',
      textGradient: 'from-cyan-600 to-teal-600',
      ctaGradient: 'from-cyan-600 to-teal-700',
      textColor: 'text-cyan-600',
      bgLight: 'bg-cyan-100',
      bgMedium: 'bg-cyan-200/20',
      borderColor: 'border-cyan-200',
      hoverColor: 'hover:bg-cyan-50'
    },
    'bg-violet-600': {
      gradient: 'from-violet-50 via-purple-50 to-violet-100',
      textGradient: 'from-violet-600 to-purple-600',
      ctaGradient: 'from-violet-600 to-purple-700',
      textColor: 'text-violet-600',
      bgLight: 'bg-violet-100',
      bgMedium: 'bg-violet-200/20',
      borderColor: 'border-violet-200',
      hoverColor: 'hover:bg-violet-50'
    },
    'bg-rose-600': {
      gradient: 'from-rose-50 via-pink-50 to-rose-100',
      textGradient: 'from-rose-600 to-pink-600',
      ctaGradient: 'from-rose-600 to-pink-700',
      textColor: 'text-rose-600',
      bgLight: 'bg-rose-100',
      bgMedium: 'bg-rose-200/20',
      borderColor: 'border-rose-200',
      hoverColor: 'hover:bg-rose-50'
    },
    'bg-slate-600': {
      gradient: 'from-slate-50 via-gray-50 to-slate-100',
      textGradient: 'from-slate-600 to-gray-600',
      ctaGradient: 'from-slate-600 to-gray-700',
      textColor: 'text-slate-600',
      bgLight: 'bg-slate-100',
      bgMedium: 'bg-slate-200/20',
      borderColor: 'border-slate-200',
      hoverColor: 'hover:bg-slate-50'
    },
    'bg-teal-600': {
      gradient: 'from-teal-50 via-cyan-50 to-teal-100',
      textGradient: 'from-teal-600 to-cyan-600',
      ctaGradient: 'from-teal-600 to-cyan-700',
      textColor: 'text-teal-600',
      bgLight: 'bg-teal-100',
      bgMedium: 'bg-teal-200/20',
      borderColor: 'border-teal-200',
      hoverColor: 'hover:bg-teal-50'
    }
  };

  return colorMap[baseColor] || colorMap['bg-purple-600'];
};