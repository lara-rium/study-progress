alter table materials
add column material_audio_link text;

update materials
set
  material_audio_link = material_link,
  material_link = null
where
  is_listenable = 1;

alter table materials
drop column is_listenable;
