FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /workspace/app


COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .

RUN ./mvnw dependency:go-offline -B

COPY src src
RUN ./mvnw package -DskipTests

FROM eclipse-temurin:21-jre-alpine
VOLUME /tmp
WORKDIR /app

COPY --from=builder /workspace/app/target/*.jar app.jar

ENTRYPOINT ["java", "-XX:+UseZGC", "-Djava.security.egd=file:/dev/./urandom", "-jar", "/app/app.jar"]
