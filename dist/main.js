"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: 'http://localhost:5173',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ transform: true }));
    app.setGlobalPrefix('api');
    app.enableVersioning({ type: common_1.VersioningType.URI, defaultVersion: '1' });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('Akiba Store API')
        .setDescription('API de Akiba Store para autenticación, catálogo, usuarios y ventas.')
        .setVersion('1.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Introduce el accessToken obtenido en /api/v1/auth/login.',
    }, 'access-token')
        .build();
    const swaggerDocument = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('api', app, swaggerDocument);
    await app.listen(process.env.PORT ?? 3000);
    console.log(`App cooriendo en ${await app.getUrl()}`);
}
bootstrap().catch((error) => {
    const message = error instanceof Error ? error.message : 'Error desconocido al iniciar';
    console.error(`No se pudo iniciar Akiba Store: ${message}`);
    process.exitCode = 1;
});
//# sourceMappingURL=main.js.map