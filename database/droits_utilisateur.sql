-- Docker donne tous les droits à l'utilisateur du site en créant la base.
-- Le site n'a besoin que de lire, ajouter, modifier et supprimer des lignes.
REVOKE ALL PRIVILEGES ON `haunted\_manor`.* FROM 'site_user'@'%';
GRANT SELECT, INSERT, UPDATE, DELETE ON `haunted\_manor`.* TO 'site_user'@'%';
