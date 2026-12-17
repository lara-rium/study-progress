alter table materials
rename column course_name to course_code;

update materials
set
  course_code = 'ID426'
where
  course_code = 'Design, Aesthetics and Technology';

update materials
set
  course_code = 'ID221'
where
  course_code = 'History of Industrial Design';
