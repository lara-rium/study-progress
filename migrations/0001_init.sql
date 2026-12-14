create table if not exists materials (
  identifier integer primary key autoincrement,
  course_name text not null,
  course_week integer not null,
  done_minutes integer not null,
  duration_minutes integer not null,
  is_listenable integer not null,
  is_optional integer not null,
  material_index integer not null,
  material_link text,
  material_name text not null
);
