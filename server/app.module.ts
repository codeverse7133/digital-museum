import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { MuseumsModule } from "./modules/museums/museums.module";
import { CollectionsModule } from "./modules/collections/collections.module";
import { ArtifactsModule } from "./modules/artifacts/artifacts.module";
import { ExhibitionsModule } from "./modules/exhibitions/exhibitions.module";
import { MediaAssetsModule } from "./modules/media-assets/media-assets.module";
import { VirtualToursModule } from "./modules/virtual-tours/virtual-tours.module";
import { NarrationsModule } from "./modules/narrations/narrations.module";
import { ContentSourcesModule } from "./modules/content-sources/content-sources.module";
import { FavoritesModule } from "./modules/favorites/favorites.module";
import { AuditLogsModule } from "./modules/audit-logs/audit-logs.module";
import { MuseumMembershipsModule } from "./modules/museum-memberships/museum-memberships.module";
import { TourScenesModule } from "./modules/tour-scenes/tour-scenes.module";
import { TourHotspotsModule } from "./modules/tour-hotspots/tour-hotspots.module";
import { CollectionArtifactsModule } from "./modules/collection-artifacts/collection-artifacts.module";
import { ExhibitionArtifactsModule } from "./modules/exhibition-artifacts/exhibition-artifacts.module";
import { ArtifactMediaModule } from "./modules/artifact-media/artifact-media.module";
import { databaseConfig } from "./config/database.config";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        databaseConfig(configService),
    }),
    AuthModule,
    UsersModule,
    MuseumsModule,
    MuseumMembershipsModule,
    CollectionsModule,
    ArtifactsModule,
    ExhibitionsModule,
    MediaAssetsModule,
    VirtualToursModule,
    NarrationsModule,
    ContentSourcesModule,
    FavoritesModule,
    AuditLogsModule,
    TourScenesModule,
    TourHotspotsModule,
    CollectionArtifactsModule,
    ExhibitionArtifactsModule,
    ArtifactMediaModule,
  ],
})
export class AppModule {}
