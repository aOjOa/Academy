import { supabase } from './app.js'

async function loadCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select(`
      id, 
      title,
      description,
      price,
      duration,
      instructors (name, avatar_url)
    `)
    
  if (error) {
    console.error('Error loading courses:', error)
    return []
  }
  
  return data
}

// استدعاء الوظيفة وعرض النتائج
loadCourses().then(courses => {
  const container = document.getElementById('courses-container')
  courses.forEach(course => {
    container.innerHTML += `
      <div class="course-card">
        <h3>${course.title}</h3>
        <p>${course.instructors.name}</p>
        <p>${course.price} ر.س</p>
      </div>
    `
  })
})