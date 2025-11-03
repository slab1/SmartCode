const db = require('../utils/database');
const IdGenerator = require('../utils/idGenerator');
const DateUtils = require('../utils/dateUtils');
const { NotFoundError } = require('../middleware/errorHandler');

class ProjectRepository {
    static async create(projectData, ownerId) {
        const project = {
            id: IdGenerator.generateWithPrefix('proj'),
            name: projectData.name,
            description: projectData.description || null,
            owner_id: ownerId,
            language: projectData.language || null,
            framework: projectData.framework || null,
            status: 'active',
            created_at: DateUtils.now(),
            updated_at: DateUtils.now()
        };

        db.run(
            `INSERT INTO projects (id, name, description, owner_id, language, framework, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [project.id, project.name, project.description, project.owner_id, project.language, 
             project.framework, project.status, project.created_at, project.updated_at]
        );

        // Create owner membership
        db.run(
            `INSERT INTO project_memberships (id, project_id, user_id, role, joined_at)
             VALUES (?, ?, ?, ?, ?)`,
            [IdGenerator.generate(), project.id, ownerId, 'owner', DateUtils.now()]
        );

        return this.findById(project.id);
    }

    static async findById(id) {
        const project = db.get('SELECT * FROM projects WHERE id = ?', [id]);
        if (!project) {
            throw new NotFoundError('Project not found');
        }
        return this.mapProject(project);
    }

    static async findByOwner(ownerId, options = {}) {
        const { page = 1, pageSize = 20, status = 'active' } = options;
        const offset = (page - 1) * pageSize;

        const projects = db.all(
            `SELECT * FROM projects 
             WHERE owner_id = ? AND status = ?
             ORDER BY updated_at DESC
             LIMIT ? OFFSET ?`,
            [ownerId, status, pageSize, offset]
        );

        return projects.map(this.mapProject);
    }

    static async findByMember(userId, options = {}) {
        const { page = 1, pageSize = 20 } = options;
        const offset = (page - 1) * pageSize;

        const projects = db.all(
            `SELECT p.* FROM projects p
             INNER JOIN project_memberships pm ON p.id = pm.project_id
             WHERE pm.user_id = ? AND p.status = 'active'
             ORDER BY p.updated_at DESC
             LIMIT ? OFFSET ?`,
            [userId, pageSize, offset]
        );

        return projects.map(this.mapProject);
    }

    static async update(id, updates) {
        const fields = [];
        const values = [];

        if (updates.name !== undefined) {
            fields.push('name = ?');
            values.push(updates.name);
        }
        if (updates.description !== undefined) {
            fields.push('description = ?');
            values.push(updates.description);
        }
        if (updates.language !== undefined) {
            fields.push('language = ?');
            values.push(updates.language);
        }
        if (updates.framework !== undefined) {
            fields.push('framework = ?');
            values.push(updates.framework);
        }
        if (updates.status !== undefined) {
            fields.push('status = ?');
            values.push(updates.status);
        }

        fields.push('updated_at = ?');
        values.push(DateUtils.now());
        values.push(id);

        if (fields.length > 1) {
            db.run(
                `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`,
                values
            );
        }

        return this.findById(id);
    }

    static async delete(id) {
        db.run('UPDATE projects SET status = ?, updated_at = ? WHERE id = ?', 
               ['deleted', DateUtils.now(), id]);
    }

    static async checkMembership(projectId, userId) {
        const membership = db.get(
            'SELECT role FROM project_memberships WHERE project_id = ? AND user_id = ?',
            [projectId, userId]
        );
        return membership ? membership.role : null;
    }

    static mapProject(project) {
        return {
            id: project.id,
            name: project.name,
            description: project.description,
            ownerId: project.owner_id,
            language: project.language,
            framework: project.framework,
            status: project.status,
            createdAt: project.created_at,
            updatedAt: project.updated_at
        };
    }
}

module.exports = ProjectRepository;
