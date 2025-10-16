<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
      xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">
<html>
<head>
    <title>Student Marks List</title>
</head>
<body>
    <h2>Student Marks Dashboard</h2>
    <table border="1" cellpadding="5" cellspacing="0">
        <tr bgcolor="#cce5ff">
            <th>Roll No</th>
            <th>Name</th>
            <th>Marks</th>
        </tr>

        <!-- Loop through each student node -->
        <xsl:for-each select="students/student">
            <tr>
                <td><xsl:value-of select="roll"/></td>
                <td><xsl:value-of select="name"/></td>
                <td>
                    <xsl:value-of select="marks"/>
                    <!-- Grade logic -->
                    <xsl:if test="marks &gt;= 85"> (Distinction)</xsl:if>
                    <xsl:if test="marks &lt; 50"> (Fail)</xsl:if>
                </td>
            </tr>
        </xsl:for-each>
    </table>
</body>
</html>
</xsl:template>

</xsl:stylesheet>
