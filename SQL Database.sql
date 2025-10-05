-- Schema for resume builder / job application tracking platform
-- PostgreSQL dialect (requires pgcrypto for gen_random_uuid)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Utility: keep updated_at current
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Users
CREATE TABLE users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        subscription_tier VARCHAR(20) DEFAULT 'free',
        subscription_status VARCHAR(20) DEFAULT 'active',
        subscription_start_date TIMESTAMP,
        subscription_end_date TIMESTAMP,
        stripe_customer_id VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP,
        is_email_verified BOOLEAN DEFAULT FALSE,
        email_verification_token VARCHAR(255),
        password_reset_token VARCHAR(255),
        password_reset_expires TIMESTAMP
);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_subscription ON users(subscription_tier, subscription_status);
CREATE TRIGGER trg_users_set_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Resumes
CREATE TABLE resumes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        template_id VARCHAR(50) NOT NULL,
        is_active BOOLEAN DEFAULT TRUE,
        ats_score INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_viewed TIMESTAMP,
        view_count INTEGER DEFAULT 0,
        download_count INTEGER DEFAULT 0
);
CREATE INDEX idx_resumes_user ON resumes(user_id);
CREATE INDEX idx_resumes_active ON resumes(user_id, is_active);
CREATE TRIGGER trg_resumes_set_updated_at BEFORE UPDATE ON resumes FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Personal info
CREATE TABLE resume_personal_info (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        full_name VARCHAR(200),
        professional_title VARCHAR(200),
        email VARCHAR(255),
        phone VARCHAR(50),
        location VARCHAR(200),
        linkedin_url VARCHAR(500),
        website_url VARCHAR(500),
        github_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_personal_resume ON resume_personal_info(resume_id);
CREATE TRIGGER trg_personal_set_updated_at BEFORE UPDATE ON resume_personal_info FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Summary
CREATE TABLE resume_summary (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        summary_text TEXT,
        ai_generated BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER trg_summary_set_updated_at BEFORE UPDATE ON resume_summary FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Experience
CREATE TABLE resume_experience (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        job_title VARCHAR(200) NOT NULL,
        company_name VARCHAR(200) NOT NULL,
        location VARCHAR(200),
        start_date DATE,
        end_date DATE,
        is_current BOOLEAN DEFAULT FALSE,
        description TEXT,
        ai_enhanced BOOLEAN DEFAULT FALSE,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_experience_resume ON resume_experience(resume_id, sort_order);
CREATE TRIGGER trg_experience_set_updated_at BEFORE UPDATE ON resume_experience FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Education
CREATE TABLE resume_education (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        degree VARCHAR(200) NOT NULL,
        school_name VARCHAR(200) NOT NULL,
        location VARCHAR(200),
        graduation_date DATE,
        gpa DECIMAL(3, 2),
        honors TEXT,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_education_resume ON resume_education(resume_id, sort_order);
CREATE TRIGGER trg_education_set_updated_at BEFORE UPDATE ON resume_education FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Skills
CREATE TABLE resume_skills (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        skill_name VARCHAR(100) NOT NULL,
        skill_category VARCHAR(50),
        proficiency_level VARCHAR(20),
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_skills_resume ON resume_skills(resume_id);
CREATE TRIGGER trg_skills_set_updated_at BEFORE UPDATE ON resume_skills FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Certifications
CREATE TABLE resume_certifications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        certification_name VARCHAR(200) NOT NULL,
        issuing_organization VARCHAR(200),
        issue_date DATE,
        expiry_date DATE,
        credential_id VARCHAR(200),
        credential_url VARCHAR(500),
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER trg_certs_set_updated_at BEFORE UPDATE ON resume_certifications FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Job applications
CREATE TABLE job_applications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
        applied_with_resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
        job_title VARCHAR(255),
        company_name VARCHAR(255),
        location VARCHAR(255),
        application_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(50) DEFAULT 'applied', -- applied, interviewing, offered, rejected, withdrawn
        source VARCHAR(255), -- LinkedIn, Indeed, company website, referral
        job_url TEXT,
        cover_letter TEXT,
        follow_up_date TIMESTAMP,
        response_received_date TIMESTAMP,
        interview_date TIMESTAMP,
        interview_stage VARCHAR(100),
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_applications_user ON job_applications(user_id);
CREATE INDEX idx_applications_status ON job_applications(status);
CREATE TRIGGER trg_applications_set_updated_at BEFORE UPDATE ON job_applications FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Resume versions (history)
CREATE TABLE resume_versions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        version_number INTEGER NOT NULL,
        snapshot JSONB NOT NULL, -- full resume snapshot
        created_by UUID REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metadata JSONB
);
CREATE INDEX idx_resume_versions_resume ON resume_versions(resume_id, version_number);

-- Exports / generation jobs
CREATE TABLE export_jobs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
        format VARCHAR(50) NOT NULL, -- pdf, docx, txt
        status VARCHAR(50) DEFAULT 'pending',
        result_url TEXT,
        error TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_export_jobs_user ON export_jobs(user_id);
CREATE TRIGGER trg_export_set_updated_at BEFORE UPDATE ON export_jobs FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Billing: invoices and payments
CREATE TABLE invoices (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        stripe_invoice_id VARCHAR(255),
        amount_cents INTEGER NOT NULL,
        currency VARCHAR(10) DEFAULT 'usd',
        status VARCHAR(50) DEFAULT 'unpaid', -- unpaid, paid, void
        issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        due_at TIMESTAMP,
        paid_at TIMESTAMP,
        metadata JSONB
);
CREATE INDEX idx_invoices_user ON invoices(user_id);

CREATE TABLE payments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
        stripe_payment_id VARCHAR(255),
        amount_cents INTEGER NOT NULL,
        currency VARCHAR(10) DEFAULT 'usd',
        status VARCHAR(50) DEFAULT 'succeeded',
        paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metadata JSONB
);
CREATE INDEX idx_payments_user ON payments(user_id);

-- Subscription change history
CREATE TABLE subscription_events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        previous_tier VARCHAR(50),
        new_tier VARCHAR(50),
        previous_status VARCHAR(50),
        new_status VARCHAR(50),
        event_source VARCHAR(100),
        event_payload JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_subscription_events_user ON subscription_events(user_id);

-- AI requests / generation logs
CREATE TABLE ai_requests (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
        model VARCHAR(100),
        prompt TEXT,
        response JSONB,
        tokens_used INTEGER,
        cost_cents BIGINT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'completed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_ai_requests_user ON ai_requests(user_id);

-- Notifications
CREATE TABLE notifications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(100),
        title VARCHAR(255),
        body TEXT,
        is_read BOOLEAN DEFAULT FALSE,
        metadata JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_notifications_user ON notifications(user_id);

-- Webhook events (for Stripe / external)
CREATE TABLE webhook_events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        provider VARCHAR(100),
        event_type VARCHAR(255),
        payload JSONB,
        received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        processed BOOLEAN DEFAULT FALSE,
        processed_at TIMESTAMP
);
CREATE INDEX idx_webhooks_provider ON webhook_events(provider, event_type);

-- Activity / audit logs
CREATE TABLE activity_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        action VARCHAR(255) NOT NULL,
        object_type VARCHAR(100),
        object_id UUID,
        details JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_activity_user ON activity_logs(user_id);

-- Sessions / API keys
CREATE TABLE user_sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        session_token TEXT UNIQUE,
        ip_address INET,
        user_agent TEXT,
        expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_sessions_user ON user_sessions(user_id);

CREATE TABLE api_keys (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        key_hash VARCHAR(255) NOT NULL,
        name VARCHAR(255),
        revoked BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_api_keys_user ON api_keys(user_id);

-- Helpful constraints / small utilities
ALTER TABLE resumes ADD CONSTRAINT chk_template_id_nonempty CHECK (char_length(template_id) > 0);
ALTER TABLE resume_skills ADD CONSTRAINT chk_skill_name_nonempty CHECK (char_length(skill_name) > 0);

-- Vacuum / performance: optional partial indexes for active users/resumes
CREATE INDEX IF NOT EXISTS idx_active_resumes_user ON resumes(user_id) WHERE is_active = TRUE;

-- End of schema