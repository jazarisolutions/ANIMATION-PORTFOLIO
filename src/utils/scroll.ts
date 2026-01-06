export const scrollToSection = (elementId: string, offsetY: number = 80) => {
  const element = document.getElementById(elementId)
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - offsetY

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

