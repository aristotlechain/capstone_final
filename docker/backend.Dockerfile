# Build
FROM maven:3.8.6-openjdk-11 AS builder
WORKDIR /app
COPY backend /app
RUN mvn clean package -DskipTests

# Run
FROM openjdk:11
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
