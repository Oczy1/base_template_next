import { Container, createTheme, CSSVariablesResolver, Input, rem } from '@mantine/core'
import classesInput from '@/styles/component/input.module.css'

const CONTAINER_SIZES: Record<string, number> = {
  xs: 480,
  sm: 768,
  md: 1024,
  lg: 1200,
  xl: 1440,
}
export const theme = createTheme({
  autoContrast: true,
  fontFamily: 'Open Sans, sans-serif',
  fontFamilyMonospace: 'Open Sans, monospace',
  headings: { fontFamily: 'Open Sans, sans-serif' },
  fontSizes: {
    xss: '0.75rem',
    xs: '.875rem',
    sm: '1rem',
    smm: '1.125rem',
    md: '1.25rem',
    lg: '1.5rem',
    xl: '1.75rem',
  },
  colors: {
    brand: [
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000',
      '#000000'
    ],
    darkBrand: [
      '#C1C2C5',
      '#A6A7AB',
      '#909296',
      '#5C5F66',
      '#373A40',
      '#2C2E33',
      '#25262B',
      '#1A1B1E',
      '#141517',
      '#101113'
    ]
  },
  breakpoints: {
    xs: '30em', // 480px
    sm: '48em', // 768px
    md: '64em', // 1024px
    lg: '75em', // 1200px
    xl: '90em', // 1440px
  },
  components: {
    Container: Container.extend({
      vars: (_, { size, fluid }) => ({
        root: {
          '--container-size': fluid
            ? '100%'
            : size !== undefined && size in CONTAINER_SIZES
              ? rem(CONTAINER_SIZES[size])
              : rem(size),
        }
      })
    }),
    Input: Input.extend({
      classNames: classesInput
    })
  },
})
export const resolver: CSSVariablesResolver = (themeColor) => ({
  variables: {
    '--hover-transition-primary': '100ms all cubic-bezier(0.32, 0, 0.67, 0) 0s',
    '--hover-transition-transform': 'transform .5s cubic-bezier(.2,3,.4,1) 0s;'
  },
  light: {

  },
  dark: {

  }
})