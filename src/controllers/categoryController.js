import Category from '../models/Category.js';

// Get all categories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.getAll();
        res.json({ success: true, data: categories });
    } catch (error) {
        console.error('Error getting categories:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch categories' });
    }
};

// Get category by ID
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.getById(id);

        if (!category) {
            return res.status(404).json({ success: false, error: 'Category not found' });
        }

        res.json({ success: true, data: category });
    } catch (error) {
        console.error('Error getting category:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch category' });
    }
};

// Create new category
export const createCategory = async (req, res) => {
    try {
        const { name, type, icon, color } = req.body;

        // Validation
        if (!name || !type) {
            return res.status(400).json({
                success: false,
                error: 'Name and type are required'
            });
        }

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({
                success: false,
                error: 'Type must be either "income" or "expense"'
            });
        }

        const result = await Category.create({ name, type, icon, color });
        const newCategory = await Category.getById(result.id);

        res.status(201).json({ success: true, data: newCategory });
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ success: false, error: 'Failed to create category' });
    }
};

// Update category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, icon, color } = req.body;

        // Validation
        if (!name || !type) {
            return res.status(400).json({
                success: false,
                error: 'Name and type are required'
            });
        }

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({
                success: false,
                error: 'Type must be either "income" or "expense"'
            });
        }

        const result = await Category.update(id, { name, type, icon, color });

        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Category not found' });
        }

        const updatedCategory = await Category.getById(id);
        res.json({ success: true, data: updatedCategory });
    } catch (error) {
        console.error('Error updating category:', error);
        res.status(500).json({ success: false, error: 'Failed to update category' });
    }
};

// Delete category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Category.delete(id);

        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Category not found' });
        }

        res.json({ success: true, message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Error deleting category:', error);
        res.status(500).json({ success: false, error: 'Failed to delete category' });
    }
};
