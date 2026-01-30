package com.example.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.dao.CourseDao;
import com.example.entities.Course;

@Service
public class CourseServiceImpl implements CourseService {

  @Autowired	
	private CourseDao courseDao;
	// List<Course> list;

	public CourseServiceImpl() {

//		list = new ArrayList<>();
//		list.add(new Course(155, "javacorecourse", "this couse content basic of java"));
//		list.add(new Course(146, "sprinbg boot", "creating spring boot first project"));

	}

	@Override
	public List<Course> getCourses() {
		// TODO Auto-generated method stub
		return courseDao.findAll();
	}

	@Override
	public Course getCourse(long courseId) {
		// TODO Auto-generated method stub
//		Course c = null;
//
//		for (Course course : list) {
//			if (course.getId() == courseId) {
//				c = course;
//				break;
//			}
//		}

	//return courseDao.getOne(courseId);
		return  courseDao.findById(courseId).get(); //find product by there id
	}

	@Override
	public Course addCourse(Course course) {
		// TODO Auto-generated method stub
//		list.add(course);

		courseDao.save(course);
		return course;
	}

	@Override
	public Course updateCourse(Course course) {

//		list.forEach(e ->{
//			if(e.getId()==course.getId())
//			{
//				e.setTitle(course.getTitle());
//				e.setDescription(course.getDescription());			
//			}
		
//		});		
		courseDao.save(course);
		return course; // if not found
	}

	@Override
	public void deleteCourse(long parselong) {
		// TODO Auto-generated method stub
		// list=this.list.stream().filter(e->e.getId()!=parselong).collect(Collectors.toList());

		Course entity = courseDao.getOne(parselong);
		courseDao.delete(entity);
	}

	// delete

}
