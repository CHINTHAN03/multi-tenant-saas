package com.enterprise.saas.backend.config;

import com.enterprise.saas.backend.tenant.TenantContext;
import com.mongodb.client.MongoClients;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.config.EnableMongoAuditing;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.SimpleMongoClientDatabaseFactory;
import com.mongodb.client.MongoClient;

@Configuration
@EnableMongoAuditing
public class MongoConfig {

    private final Environment environment;

    public MongoConfig(Environment environment) {
        this.environment = environment;
    }

    @Bean
    public MongoClient mongoClient() {
        String uri = environment.getProperty("spring.data.mongodb.uri");
        return MongoClients.create(uri);
    }

    @Bean
    public MongoDatabaseFactory mongoDbFactory(MongoClient mongoClient) {
        return new SimpleMongoClientDatabaseFactory(mongoClient, "default_db") {
            @Override
            public com.mongodb.client.MongoDatabase getMongoDatabase() throws org.springframework.dao.DataAccessException {
                String tenantId = TenantContext.getTenantId();
                if (tenantId == null || tenantId.isBlank() || tenantId.equals("public")) {
                    return super.getMongoDatabase("saas_public");
                }
                return super.getMongoDatabase("tenant_" + tenantId);
            }
        };
    }

    @Bean
    public MongoTemplate mongoTemplate(MongoClient mongoClient) {
        return new MongoTemplate(mongoDbFactory(mongoClient));
    }
}
