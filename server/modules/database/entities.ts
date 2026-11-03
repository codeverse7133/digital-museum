import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Unique,
  PrimaryColumn,
} from "typeorm";

export enum PlatformRole {
  USER = "user",
  ADMIN = "admin",
}

export enum ContentStatus {
  DRAFT = "draft",
  PENDING = "pending",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

@Entity("users")
export class UserEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index("idx_users_email", { unique: true })
  @Column({ type: "varchar", length: 255, unique: true })
  email: string;

  @Column({ type: "text", select: false })
  password_hash: string;

  @Column({ type: "varchar", length: 150 })
  display_name: string;

  @Column({ type: "uuid", nullable: true })
  avatar_media_id: string | null;

  @Column({ type: "varchar", length: 30, default: "active" })
  status: string;

  @Column({ type: "varchar", length: 20, default: PlatformRole.USER })
  platform_role: PlatformRole;

  @Column({ type: "timestamptz", nullable: true })
  email_verified_at: Date | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("museums")
export class MuseumEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 200 })
  name: string;

  @Index("idx_museums_slug", { unique: true })
  @Column({ type: "varchar", length: 220, unique: true })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "uuid", nullable: true })
  logo_media_id: string | null;

  @Column({ type: "uuid", nullable: true })
  cover_media_id: string | null;

  @Column({ type: "text", nullable: true })
  address: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  contact_email: string | null;

  @Column({ type: "text", nullable: true })
  website_url: string | null;

  @Index("idx_museums_status")
  @Column({ type: "varchar", length: 30, default: "draft" })
  status: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("museum_memberships")
@Unique("uq_museum_memberships_museum_user", ["museum_id", "user_id"])
export class MuseumMembershipEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index("idx_memberships_museum")
  @Column({ type: "uuid" })
  museum_id: string;

  @Index("idx_memberships_user")
  @Column({ type: "uuid" })
  user_id: string;

  @Column({ type: "varchar", length: 30 })
  role: string;

  @Column({ type: "varchar", length: 30, default: "active" })
  status: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("collections")
@Unique("uq_collections_museum_slug", ["museum_id", "slug"])
@Index("idx_collections_museum_status", ["museum_id", "status"])
export class CollectionEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  museum_id: string;

  @Column({ type: "varchar", length: 220 })
  title: string;

  @Column({ type: "varchar", length: 240 })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "uuid", nullable: true })
  cover_media_id: string | null;

  @Column({ type: "varchar", length: 30, default: ContentStatus.DRAFT })
  status: ContentStatus;

  @Column({ type: "timestamptz", nullable: true })
  published_at: Date | null;

  @Column({ type: "uuid", nullable: true })
  created_by: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("artifacts")
@Unique("uq_artifacts_museum_slug", ["museum_id", "slug"])
@Index("idx_artifacts_museum_status_published", [
  "museum_id",
  "status",
  "published_at",
])
export class ArtifactEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  museum_id: string;

  @Column({ type: "varchar", length: 100, nullable: true })
  accession_number: string | null;

  @Column({ type: "varchar", length: 250 })
  title: string;

  @Column({ type: "varchar", length: 270 })
  slug: string;

  @Column({ type: "varchar", length: 500, nullable: true })
  summary: string | null;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "varchar", length: 150, nullable: true })
  historical_period: string | null;

  @Column({ type: "varchar", length: 150, nullable: true })
  date_display: string | null;

  @Column({ type: "varchar", length: 250, nullable: true })
  material: string | null;

  @Column({ type: "varchar", length: 250, nullable: true })
  dimensions: string | null;

  @Column({ type: "varchar", length: 250, nullable: true })
  origin_location: string | null;

  @Column({ type: "text", nullable: true })
  provenance: string | null;

  @Column({ type: "varchar", length: 120, nullable: true })
  category: string | null;

  @Column({ type: "varchar", length: 30, default: ContentStatus.DRAFT })
  status: ContentStatus;

  @Column({ type: "text", nullable: true })
  review_note: string | null;

  @Column({ type: "timestamptz", nullable: true })
  published_at: Date | null;

  @Column({ type: "uuid", nullable: true })
  created_by: string | null;

  @Column({ type: "uuid", nullable: true })
  updated_by: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("collection_artifacts")
export class CollectionArtifactEntity {
  @PrimaryColumn({ type: "uuid" })
  collection_id: string;

  @PrimaryColumn({ type: "uuid" })
  artifact_id: string;

  @Column({ type: "int", default: 0 })
  display_order: number;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

@Entity("exhibitions")
@Unique("uq_exhibitions_museum_slug", ["museum_id", "slug"])
@Index("idx_exhibitions_museum_status", ["museum_id", "status"])
export class ExhibitionEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  museum_id: string;

  @Column({ type: "varchar", length: 250 })
  title: string;

  @Column({ type: "varchar", length: 270 })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "uuid", nullable: true })
  cover_media_id: string | null;

  @Column({ type: "timestamptz", nullable: true })
  starts_at: Date | null;

  @Column({ type: "timestamptz", nullable: true })
  ends_at: Date | null;

  @Column({ type: "varchar", length: 30, default: ContentStatus.DRAFT })
  status: ContentStatus;

  @Column({ type: "timestamptz", nullable: true })
  published_at: Date | null;

  @Column({ type: "uuid", nullable: true })
  created_by: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("exhibition_artifacts")
export class ExhibitionArtifactEntity {
  @PrimaryColumn({ type: "uuid" })
  exhibition_id: string;

  @PrimaryColumn({ type: "uuid" })
  artifact_id: string;

  @Column({ type: "int", default: 0 })
  display_order: number;

  @Column({ type: "varchar", length: 200, nullable: true })
  section_title: string | null;

  @Column({ type: "text", nullable: true })
  curator_note: string | null;
}

@Entity("media_assets")
@Index("idx_media_assets_museum_status", ["museum_id", "status"])
export class MediaAssetEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", nullable: true })
  museum_id: string | null;

  @Column({ type: "uuid", nullable: true })
  uploaded_by: string | null;

  @Column({ type: "varchar", length: 255 })
  original_name: string;

  @Column({ type: "text" })
  storage_key: string;

  @Column({ type: "text", nullable: true })
  public_url: string | null;

  @Column({ type: "varchar", length: 150 })
  mime_type: string;

  @Column({ type: "varchar", length: 30 })
  media_type: string;

  @Column({ type: "bigint" })
  file_size: string;

  @Column({ type: "int", nullable: true })
  width: number | null;

  @Column({ type: "int", nullable: true })
  height: number | null;

  @Column({ type: "numeric", precision: 10, scale: 2, nullable: true })
  duration_seconds: string | null;

  @Column({ type: "varchar", length: 30, default: "uploading" })
  status: string;

  @Column({ type: "jsonb", nullable: true })
  metadata: Record<string, unknown> | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

@Entity("artifact_media")
export class ArtifactMediaEntity {
  @PrimaryColumn({ type: "uuid" })
  artifact_id: string;

  @PrimaryColumn({ type: "uuid" })
  media_asset_id: string;

  @Column({ type: "varchar", length: 30, default: "gallery" })
  role: string;

  @Column({ type: "int", default: 0 })
  display_order: number;

  @Column({ type: "text", nullable: true })
  alt_text: string | null;
}

@Entity("virtual_tours")
@Unique("uq_virtual_tours_museum_slug", ["museum_id", "slug"])
@Index("idx_virtual_tours_museum_status", ["museum_id", "status"])
export class VirtualTourEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  museum_id: string;

  @Column({ type: "varchar", length: 250 })
  title: string;

  @Column({ type: "varchar", length: 270 })
  slug: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "uuid", nullable: true })
  cover_media_id: string | null;

  @Column({ type: "varchar", length: 30, default: ContentStatus.DRAFT })
  status: ContentStatus;

  @Column({ type: "timestamptz", nullable: true })
  published_at: Date | null;

  @Column({ type: "uuid", nullable: true })
  created_by: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("tour_scenes")
@Index("idx_tour_scenes_tour_order", ["tour_id", "display_order"])
export class TourSceneEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  tour_id: string;

  @Column({ type: "varchar", length: 200 })
  title: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "uuid", nullable: true })
  panorama_media_id: string | null;

  @Column({ type: "uuid", nullable: true })
  thumbnail_media_id: string | null;

  @Column({ type: "numeric", precision: 8, scale: 3, default: 0 })
  initial_yaw: string;

  @Column({ type: "numeric", precision: 8, scale: 3, default: 0 })
  initial_pitch: string;

  @Column({ type: "int", default: 0 })
  display_order: number;

  @Column({ type: "boolean", default: false })
  is_start_scene: boolean;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("tour_hotspots")
@Index("idx_tour_hotspots_scene_order", ["scene_id", "display_order"])
export class TourHotspotEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  scene_id: string;

  @Column({ type: "varchar", length: 30 })
  type: string;

  @Column({ type: "varchar", length: 150 })
  label: string;

  @Column({ type: "numeric", precision: 8, scale: 3 })
  pitch: string;

  @Column({ type: "numeric", precision: 8, scale: 3 })
  yaw: string;

  @Column({ type: "uuid", nullable: true })
  target_scene_id: string | null;

  @Column({ type: "uuid", nullable: true })
  target_artifact_id: string | null;

  @Column({ type: "text", nullable: true })
  info_text: string | null;

  @Column({ type: "int", default: 0 })
  display_order: number;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

@Entity("narrations")
export class NarrationEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index("idx_narrations_museum")
  @Column({ type: "uuid" })
  museum_id: string;

  @Column({ type: "uuid", nullable: true })
  artifact_id: string | null;

  @Column({ type: "uuid", nullable: true })
  scene_id: string | null;

  @Column({ type: "varchar", length: 200, nullable: true })
  title: string | null;

  @Column({ type: "text" })
  text_content: string;

  @Column({ type: "varchar", length: 15, default: "vi-VN" })
  language: string;

  @Column({ type: "varchar", length: 80, nullable: true })
  tts_provider: string | null;

  @Column({ type: "varchar", length: 120, nullable: true })
  voice_id: string | null;

  @Column({ type: "numeric", precision: 4, scale: 2, default: 1 })
  speaking_rate: string;

  @Column({ type: "varchar", length: 128, nullable: true })
  text_hash: string | null;

  @Column({ type: "uuid", nullable: true })
  audio_media_id: string | null;

  @Column({ type: "varchar", length: 30, default: "draft" })
  status: string;

  @Column({ type: "text", nullable: true })
  error_message: string | null;

  @Column({ type: "uuid", nullable: true })
  created_by: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}

@Entity("content_sources")
export class ContentSourceEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index("idx_content_sources_artifact")
  @Column({ type: "uuid" })
  artifact_id: string;

  @Column({ type: "varchar", length: 300 })
  title: string;

  @Column({ type: "varchar", length: 200, nullable: true })
  creator: string | null;

  @Column({ type: "varchar", length: 200, nullable: true })
  publisher: string | null;

  @Column({ type: "text", nullable: true })
  source_url: string | null;

  @Column({ type: "date", nullable: true })
  publication_date: string | null;

  @Column({ type: "date", nullable: true })
  accessed_at: string | null;

  @Column({ type: "text", nullable: true })
  reference_note: string | null;

  @Column({ type: "varchar", length: 50, default: "other" })
  source_type: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

@Entity("favorites")
@Index("idx_favorites_user_created", ["user_id", "created_at"])
export class FavoriteEntity {
  @PrimaryColumn({ type: "uuid" })
  user_id: string;

  @PrimaryColumn({ type: "uuid" })
  artifact_id: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

@Entity("audit_logs")
@Index("idx_audit_logs_museum", ["museum_id"])
@Index("idx_audit_logs_actor", ["actor_user_id"])
export class AuditLogEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", nullable: true })
  actor_user_id: string | null;

  @Column({ type: "uuid", nullable: true })
  museum_id: string | null;

  @Column({ type: "varchar", length: 100 })
  action: string;

  @Column({ type: "varchar", length: 80 })
  entity_type: string;

  @Column({ type: "uuid", nullable: true })
  entity_id: string | null;

  @Column({ type: "jsonb", nullable: true })
  before_data: Record<string, unknown> | null;

  @Column({ type: "jsonb", nullable: true })
  after_data: Record<string, unknown> | null;

  @Column({ type: "inet", nullable: true })
  ip_address: string | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}

export const ALL_ENTITIES = [
  UserEntity,
  MuseumEntity,
  MuseumMembershipEntity,
  CollectionEntity,
  ArtifactEntity,
  CollectionArtifactEntity,
  ExhibitionEntity,
  ExhibitionArtifactEntity,
  MediaAssetEntity,
  ArtifactMediaEntity,
  VirtualTourEntity,
  TourSceneEntity,
  TourHotspotEntity,
  NarrationEntity,
  ContentSourceEntity,
  FavoriteEntity,
  AuditLogEntity,
];
