import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { hideToast } from '../store/slices/toastSlice'

export default function Toast() {
  const dispatch = useDispatch()
  const { message, visible } = useSelector((s) => s.toast)

  useEffect(() => {
    if (visible) {
      const id = setTimeout(() => dispatch(hideToast()), 3000)
      return () => clearTimeout(id)
    }
  }, [visible, dispatch])

  return <div className={`toast ${visible ? 'show' : ''}`}>{message}</div>
}
