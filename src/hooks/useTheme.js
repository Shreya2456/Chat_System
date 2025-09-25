import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme, setTheme } from '../store/themeSlice'

export const useTheme = () => {
  const theme = useSelector(state => state.theme.mode)
  const dispatch = useDispatch()

  return {
    theme,
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (mode) => dispatch(setTheme(mode))
  }
}