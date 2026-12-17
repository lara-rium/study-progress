alter table materials
add column user_identifier text references "user" ("id") on delete cascade;

update materials
set
  user_identifier = (
    select
      "id"
    from
      "user"
    limit
      1
  )
where
  user_identifier is null;
