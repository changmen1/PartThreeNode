const {
    createUsersTable,
    insertUser,
    fetchAllUsers,
    updateUserInfo,
    deleteInfo
} = require("./concepts/basic-queries");
const { getUsersWhere, getSortedUsers, getPaginatedUsers } = require("./concepts/filtering-sorting");
const { insertNewPost, createPostsTable } = require("./concepts/relationships");
const {
    getUsersWithPosts,
    getAllUsersAndTheirPosts,
} = require("./concepts/joins");
const {
    countPostsByUser,
    averagePostsPerUser,
} = require("./concepts/aggregation");

//test basic queries
async function testBasicQueries() {
    try {
        // await createUsersTable();

        // Insert new users
        // await insertUser("朱昕龙", "zxl@gmail.com");
        // await insertUser("李瑶", "ly@gmail.com");
        // await insertUser("郭艺", "gy@gmail.com");
        // await insertUser("王祖贤", "wzx@gmail.com");
        // await insertUser("周慧敏", "zhm@gmail.com");
        // await insertUser("林志玲", "lzl@gmail.com");

        // const allUsers = await fetchAllUsers();
        // console.log(allUsers);

        // const updatedUser = await updateUserInfo(
        //     "朱昕龙",
        //     "zxl17339811909@163.com"
        // );
        // console.log(updatedUser);

        const deletedUser = await deleteInfo("王祖贤");
        console.log(deletedUser);
    } catch (e) {
        console.error("Error", error);
    }
}

async function testFilterAndSortQueries() {
    try {
        //get users with a username whose username starting with z
        // const zFilteredUsers = await getUsersWhere("username LIKE '朱%'");
        // console.log(zFilteredUsers);

        // const sortedUsers = await getSortedUsers("created_at", "DESC");
        // console.log(sortedUsers);

        const paginatedUsers = await getPaginatedUsers(2, 0);
        console.log("paginatedUsers", paginatedUsers);
    } catch (e) {
        console.error("Error", error);
    }
}

async function testRelationshipQueries() {
    try {
        await createPostsTable();
        await insertNewPost("倩女幽魂2", "王祖贤，张国荣", 1);
        await insertNewPost("倩女幽魂3", "梁朝伟，牛五", 2);
    } catch (e) {
        console.error("Error", error);
    }
}

async function testJoinQueries() {
    try {
        // const usersWithPosts = await getUsersWithPosts();
        // console.log(usersWithPosts);
        const allUsersWithAllPosts = await getAllUsersAndTheirPosts();
        console.log(allUsersWithAllPosts);
    } catch (e) {
        console.error(e);
    }
}

async function testAggregateQuerise() {
    try {
        // const postCount = await countPostsByUser();
        // console.log(postCount);

        const averagePostsPerUserInfo = await averagePostsPerUser();
        console.log(averagePostsPerUserInfo);
    } catch (e) {
        console.error(e);
    }
}

async function testAllQueries() {
    // await testBasicQueries();
    // await testFilterAndSortQueries();
    // await testRelationshipQueries();
    // await testJoinQueries();
    await testAggregateQuerise();
}

testAllQueries();