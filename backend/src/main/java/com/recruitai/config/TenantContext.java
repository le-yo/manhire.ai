package com.recruitai.config;

import org.springframework.stereotype.Component;

@Component
public class TenantContext {
    
    private static final ThreadLocal<String> currentTenant = new ThreadLocal<>();
    
    public void setTenantId(String tenantId) {
        currentTenant.set(tenantId);
    }
    
    public String getTenantId() {
        return currentTenant.get();
    }
    
    public void clear() {
        currentTenant.remove();
    }
    
    public String getDatabaseName() {
        String tenantId = getTenantId();
        if (tenantId == null || tenantId.isEmpty()) {
            return "recruitment_saas_default";
        }
        return "recruitment_saas_" + tenantId;
    }
}
