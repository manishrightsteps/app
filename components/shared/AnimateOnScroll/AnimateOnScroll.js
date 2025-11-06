import { useAnimateOnScroll } from "@/hooks/useAnimateOnScroll"

export const AnimateOnScroll = ({ 
  children, 
  delay = 0, 
  className = '',
  animationType = 'slideUp',
  duration = 'duration-600',
  easing = 'ease-out',
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
  ...props 
}) => {
  const [elementRef, isVisible] = useAnimateOnScroll({
    threshold,
    rootMargin,
    triggerOnce
  })
  
  const animations = {
    slideUp: {
      hidden: 'opacity-0 translate-y-5',
      visible: 'opacity-100 translate-y-0'
    },
    slideDown: {
      hidden: 'opacity-0 -translate-y-5',
      visible: 'opacity-100 translate-y-0'
    },
    slideLeft: {
      hidden: 'opacity-0 translate-x-5',
      visible: 'opacity-100 translate-x-0'
    },
    slideRight: {
      hidden: 'opacity-0 -translate-x-5',
      visible: 'opacity-100 translate-x-0'
    },
    fade: {
      hidden: 'opacity-0',
      visible: 'opacity-100'
    },
    scale: {
      hidden: 'opacity-0 scale-95',
      visible: 'opacity-100 scale-100'
    },
    scaleUp: {
      hidden: 'opacity-0 scale-110',
      visible: 'opacity-100 scale-100'
    },
    rotateIn: {
      hidden: 'opacity-0 rotate-12 scale-95',
      visible: 'opacity-100 rotate-0 scale-100'
    }
  }

  const currentAnimation = animations[animationType] || animations.slideUp

  return (
    <div
      ref={elementRef}
      className={`
        transition-all ${duration} ${easing}
        ${isVisible ? currentAnimation.visible : currentAnimation.hidden}
        ${className}
      `}
      style={{ 
        transitionDelay: `${delay}ms`,
        ...props.style 
      }}
      {...props}
    >
      {children}
    </div>
  )
}