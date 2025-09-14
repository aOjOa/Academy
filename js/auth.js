import { supabase } from './app.js'

// تسجيل مستخدم جديد
document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: document.getElementById('full_name').value,
        role: 'student'
      }
    }
  })
  
  if (error) alert(error.message)
  else window.location.href = '/dashboard'
})

// تسجيل الدخول
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email: document.getElementById('email').value,
    password: document.getElementById('password').value
  })
  
  if (error) alert(error.message)
  else window.location.href = '/dashboard'
})