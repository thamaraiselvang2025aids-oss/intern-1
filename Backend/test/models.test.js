const test = require('node:test');
const assert = require('node:assert/strict');
const Product = require('../models/Product');
const Task = require('../models/Task');

test('Task requires a title and applies default values', async () => {
    const task = new Task({ title: '  Read a chapter  ' });

    assert.equal(task.title, 'Read a chapter');
    assert.equal(task.description, '');
    assert.equal(task.completed, false);
    await task.validate();
});

test('Task rejects a missing title', async () => {
    const task = new Task({});

    await assert.rejects(task.validate(), (error) => {
        assert.ok(error.errors.title);
        return true;
    });
});

test('Product accepts a supported category and non-negative price', async () => {
    const product = new Product({
        id: 'test-bag',
        name: 'Test bag',
        category: 'Bags',
        price: 10,
        image: 'https://example.com/bag.jpg',
        description: 'A test product',
        color: 'Brown',
    });

    await product.validate();
});

test('Product rejects unsupported categories and negative prices', async () => {
    const product = new Product({
        id: 'test-shoes',
        name: 'Test shoes',
        category: 'Shoes',
        price: -1,
        image: 'https://example.com/shoes.jpg',
        description: 'A test product',
        color: 'Black',
    });

    await assert.rejects(product.validate(), (error) => {
        assert.ok(error.errors.category);
        assert.ok(error.errors.price);
        return true;
    });
});
