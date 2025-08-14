# backend/Dockerfile
FROM eclipse-temurin:21-jre-alpine AS runner
WORKDIR /app

COPY target/spring-boot-security-jwt-mongodb-0.0.1-SNAPSHOT.jar ./app.jar

ENTRYPOINT ["java","-jar","/app/app.jar"]
