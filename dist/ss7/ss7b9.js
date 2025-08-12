"use strict";
class User {
    constructor(id, posts = [], followers = []) {
        this.id = id;
        this.posts = posts;
        this.followers = followers;
    }
    createPost(post) {
        this.posts.push(post);
    }
    comment(post, commentContent) {
        const comment = new CComment(Date.now(), this.id, commentContent);
        post.addComment(comment);
    }
    follow(user) {
        if (user.id !== this.id && !this.followers.some(follower => follower.id === user.id)) {
            this.followers.push(user);
        }
    }
    likePost(post) {
        post.addLike(this.id);
    }
    viewFeed() {
        const feed = [];
        feed.push(...this.posts);
        this.followers.forEach(follower => {
            feed.push(...follower.posts);
        });
        return feed.sort((a, b) => b.id - a.id);
    }
}
class Post {
    constructor(id, likes = [], comments = [], userId, content) {
        this.id = id;
        this.likes = likes;
        this.comments = comments;
        this.userId = userId;
        this.content = content;
    }
    addLike(userId) {
        if (!this.likes.some(user => user.id === userId)) {
            this.likes.push(new User(userId));
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class CComment {
    constructor(id, userId, content, replies = []) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = replies;
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);
const post1 = new Post(101, [], [], 1, "Bài đăng đầu tiên của User 1!");
const post2 = new Post(102, [], [], 2, "Bài đăng đầu tiên của User 2!");
user1.createPost(post1);
user2.createPost(post2);
user1.follow(user2);
console.log(`User 1 đang theo dõi: ${user1.followers.map(u => u.id)}`);
user3.likePost(post1);
console.log(`Lượt thích bài đăng 101: ${post1.likes.map(u => u.id)}`);
user2.comment(post1, "Bình luận tuyệt vời!");
console.log(`Bình luận bài đăng 101: ${post1.comments.map(c => c.content)}`);
const comment = post1.comments[0];
const reply = new CComment(Date.now(), 3, "Phản hồi cho bình luận!");
comment.addReply(reply);
console.log(`Phản hồi cho bình luận: ${comment.replies.map(r => r.content)}`);
const feed = user1.viewFeed();
console.log("Nguồn cấp dữ liệu của User 1:");
feed.forEach(post => {
    console.log(`Post ID: ${post.id}, Content: ${post.content}, By User: ${post.userId}`);
});
