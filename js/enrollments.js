import { supabase } from './app.js'

// التسجيل في دورة
async function enrollInCourse(courseId) {
  const user = await supabase.auth.getUser()
  
  if (!user.data.user) {
    alert('يجب تسجيل الدخول أولاً')
    return
  }

  const { error } = await supabase
    .from('enrollments')
    .insert({
      user_id: user.data.user.id,
      course_id: courseId
    })
    
  if (error) alert('حدث خطأ في التسجيل')
  else alert('تم التسجيل بنجاح!')
}

// جلب دورات المستخدم
async function getUserCourses() {
  const user = await supabase.auth.getUser()
  
  const { data } = await supabase
    .from('enrollments')
    .select(`
      courses (id, title, description)
    `)
    .eq('user_id', user.data.user.id)
    
  return data
}