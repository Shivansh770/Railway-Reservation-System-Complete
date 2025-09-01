using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrainC1.Migrations
{
    /// <inheritdoc />
    public partial class m4 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "UQ__Tier__F8BF561BC5A4E59F",
                table: "Tier");

            migrationBuilder.CreateIndex(
                name: "IX_Tier_ClassName",
                table: "Tier",
                column: "ClassName");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Tier_ClassName",
                table: "Tier");

            migrationBuilder.CreateIndex(
                name: "UQ__Tier__F8BF561BC5A4E59F",
                table: "Tier",
                column: "ClassName",
                unique: true);
        }
    }
}
